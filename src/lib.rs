mod resource_pack;

use bevy::{
    asset::RenderAssetUsages,
    prelude::*,
    render::mesh::PrimitiveTopology,
};

const CHUNK_SIZE: i32 = 16;
const MOVE_SPEED: f32 = 4.0;
const CAMERA_SENSITIVITY: f32 = 0.008;
const CAMERA_DISTANCE: f32 = 9.5;

#[derive(Resource)]
struct CameraLookState {
    last_position: Option<Vec2>,
    yaw: f32,
    pitch: f32,
}

impl Default for CameraLookState {
    fn default() -> Self {
        Self { last_position: None, yaw: 0.56, pitch: 0.62 }
    }
}

#[derive(Component)]
struct VoxelChunk {
    coordinates: IVec3,
    size: i32,
}

#[derive(Component)]
struct Player;

#[derive(Component, Clone, Copy)]
enum TouchControl {
    Forward,
    Back,
    Left,
    Right,
    Jump,
}

#[bevy_main]
fn main() {
    App::new()
        .add_plugins(DefaultPlugins)
        .init_resource::<CameraLookState>()
        .add_systems(Startup, (setup_scene, setup_touch_controls, report_resource_pack_support))
        .add_systems(Update, (move_player, camera_look, follow_player))
        .run();
}

fn setup_scene(
    mut commands: Commands,
    mut meshes: ResMut<Assets<Mesh>>,
    mut materials: ResMut<Assets<StandardMaterial>>,
) {
    commands.spawn((
        Camera3d::default(),
        Transform::from_xyz(12.0, 14.0, 19.0).looking_at(Vec3::new(7.5, 0.0, 7.5), Vec3::Y),
    ));
    commands.spawn((
        DirectionalLight {
            illuminance: 12_000.0,
            shadows_enabled: true,
            ..default()
        },
        Transform::from_xyz(5.0, 10.0, 5.0).looking_at(Vec3::ZERO, Vec3::Y),
    ));

    let grass = materials.add(StandardMaterial {
        base_color: Color::srgb(0.28, 0.62, 0.24),
        perceptual_roughness: 1.0,
        ..default()
    });
    let player_material = materials.add(StandardMaterial {
        base_color: Color::srgb(0.25, 0.65, 0.95),
        perceptual_roughness: 0.85,
        ..default()
    });

    commands.spawn((
        Mesh3d(meshes.add(build_flat_chunk_mesh(CHUNK_SIZE))),
        MeshMaterial3d(grass),
        Transform::from_xyz(0.0, -1.0, 0.0),
        VoxelChunk {
            coordinates: IVec3::ZERO,
            size: CHUNK_SIZE,
        },
    ));

    commands.spawn((
        Mesh3d(meshes.add(Cuboid::new(0.7, 1.8, 0.7))),
        MeshMaterial3d(player_material),
        Transform::from_xyz(7.5, 0.9, 7.5),
        Player,
    ));
}

fn setup_touch_controls(mut commands: Commands) {
    // Translucent, rounded touch controls: directional pad at left, jump at right.
    spawn_control(&mut commands, "▲", TouchControl::Forward, 82.0, 150.0, 58.0);
    spawn_control(&mut commands, "▼", TouchControl::Back, 82.0, 20.0, 58.0);
    spawn_control(&mut commands, "◀", TouchControl::Left, 20.0, 85.0, 58.0);
    spawn_control(&mut commands, "▶", TouchControl::Right, 144.0, 85.0, 58.0);
    spawn_control(&mut commands, "JUMP", TouchControl::Jump, 0.0, 0.0, 82.0);
}

fn spawn_control(
    commands: &mut Commands,
    label: &'static str,
    control: TouchControl,
    left: f32,
    bottom: f32,
    size: f32,
) {
    let mut node = Node {
        position_type: PositionType::Absolute,
        width: Val::Px(size),
        height: Val::Px(size),
        justify_content: JustifyContent::Center,
        align_items: AlignItems::Center,
        ..default()
    };

    if matches!(control, TouchControl::Jump) {
        node.right = Val::Px(28.0);
        node.bottom = Val::Px(38.0);
        node.width = Val::Px(size + 10.0);
        node.height = Val::Px(size + 10.0);
    } else {
        node.left = Val::Px(left);
        node.bottom = Val::Px(bottom);
    }

    commands.spawn((
        Button,
        node,
        BackgroundColor(Color::srgba(0.72, 0.9, 0.76, 0.22)),
        BorderRadius::all(Val::Px(size * 0.28)),
        control,
    )).with_children(|parent| {
        parent.spawn((
            Text::new(label),
            TextFont {
                font_size: if label == "JUMP" { 15.0 } else { 25.0 },
                ..default()
            },
            TextColor(Color::srgba(0.94, 1.0, 0.91, 0.96)),
        ));
    });
}

fn move_player(
    time: Res<Time>,
    controls: Query<(&Interaction, &TouchControl), With<Button>>,
    mut player: Query<&mut Transform, With<Player>>,
) {
    let Ok(mut transform) = player.get_single_mut() else {
        return;
    };

    let mut direction = Vec3::ZERO;
    let mut jump = false;
    for (interaction, control) in &controls {
        if *interaction != Interaction::Pressed {
            continue;
        }
        match control {
            TouchControl::Forward => direction.z -= 1.0,
            TouchControl::Back => direction.z += 1.0,
            TouchControl::Left => direction.x -= 1.0,
            TouchControl::Right => direction.x += 1.0,
            TouchControl::Jump => jump = true,
        }
    }

    if direction.length_squared() > 0.0 {
        transform.translation += direction.normalize() * MOVE_SPEED * time.delta_secs();
    }
    if jump && transform.translation.y <= 0.91 {
        transform.translation.y = 2.4;
    } else if transform.translation.y > 0.91 {
        transform.translation.y = (transform.translation.y - 5.5 * time.delta_secs()).max(0.9);
    }

    transform.translation.x = transform.translation.x.clamp(0.5, CHUNK_SIZE as f32 - 0.5);
    transform.translation.z = transform.translation.z.clamp(0.5, CHUNK_SIZE as f32 - 0.5);
}

fn camera_look(
    touches: Res<Touches>,
    windows: Query<&Window, With<PrimaryWindow>>,
    mut state: ResMut<CameraLookState>,
) {
    let Ok(window) = windows.get_single() else { return; };
    // Reserve the left side for movement; drag on the right to orbit.
    let active_touch = touches.iter()
        .find(|touch| touch.position().x > window.width() * 0.42);
    if let Some(touch) = active_touch {
        let position = touch.position();
        if let Some(previous) = state.last_position {
            let delta = position - previous;
            state.yaw -= delta.x * CAMERA_SENSITIVITY;
            state.pitch = (state.pitch + delta.y * CAMERA_SENSITIVITY)
                .clamp(-0.15, 1.35);
        }
        state.last_position = Some(position);
    } else {
        state.last_position = None;
    }
}

fn follow_player(
    player: Query<&Transform, With<Player>>,
    mut camera: Query<&mut Transform, (With<Camera3d>, Without<Player>)>,
    state: Res<CameraLookState>,
) {
    let Ok(player) = player.get_single() else { return; };
    let Ok(mut camera) = camera.get_single_mut() else { return; };
    let target = player.translation + Vec3::Y * 0.65;
    let horizontal = CAMERA_DISTANCE * state.pitch.cos();
    let offset = Vec3::new(
        state.yaw.sin() * horizontal,
        CAMERA_DISTANCE * state.pitch.sin() + 1.5,
        state.yaw.cos() * horizontal,
    );
    camera.translation = target + offset;
    camera.look_at(target, Vec3::Y);
}

fn build_flat_chunk_mesh(size: i32) -> Mesh {
    let mut positions: Vec<[f32; 3]> = Vec::new();
    let mut normals: Vec<[f32; 3]> = Vec::new();
    let mut uvs: Vec<[f32; 2]> = Vec::new();
    let mut indices: Vec<u32> = Vec::new();

    for x in 0..size {
        for z in 0..size {
            push_quad(
                &mut positions, &mut normals, &mut uvs, &mut indices,
                [
                    [x as f32, 1.0, z as f32],
                    [x as f32, 1.0, (z + 1) as f32],
                    [(x + 1) as f32, 1.0, (z + 1) as f32],
                    [(x + 1) as f32, 1.0, z as f32],
                ],
                [0.0, 1.0, 0.0],
            );
        }
    }

    let s = size as f32;
    let side_faces = [
        ([[0.0, 0.0, 0.0], [s, 0.0, 0.0], [s, 1.0, 0.0], [0.0, 1.0, 0.0]], [0.0, 0.0, -1.0]),
        ([[s, 0.0, s], [0.0, 0.0, s], [0.0, 1.0, s], [s, 1.0, s]], [0.0, 0.0, 1.0]),
        ([[0.0, 0.0, s], [0.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 1.0, s]], [-1.0, 0.0, 0.0]),
        ([[s, 0.0, 0.0], [s, 0.0, s], [s, 1.0, s], [s, 1.0, 0.0]], [1.0, 0.0, 0.0]),
    ];
    for (corners, normal) in side_faces {
        push_quad(&mut positions, &mut normals, &mut uvs, &mut indices, corners, normal);
    }

    let mut mesh = Mesh::new(PrimitiveTopology::TriangleList, RenderAssetUsages::default());
    mesh.insert_attribute(Mesh::ATTRIBUTE_POSITION, positions);
    mesh.insert_attribute(Mesh::ATTRIBUTE_NORMAL, normals);
    mesh.insert_attribute(Mesh::ATTRIBUTE_UV_0, uvs);
    mesh.insert_indices(bevy::render::mesh::Indices::U32(indices));
    mesh
}

fn push_quad(
    positions: &mut Vec<[f32; 3]>,
    normals: &mut Vec<[f32; 3]>,
    uvs: &mut Vec<[f32; 2]>,
    indices: &mut Vec<u32>,
    corners: [[f32; 3]; 4],
    normal: [f32; 3],
) {
    let base = positions.len() as u32;
    positions.extend(corners);
    normals.extend([normal; 4]);
    uvs.extend([[0.0, 0.0], [0.0, 1.0], [1.0, 1.0], [1.0, 0.0]]);
    indices.extend([base, base + 1, base + 2, base, base + 2, base + 3]);
}

fn report_resource_pack_support(query: Query<&VoxelChunk>) {
    if let Ok(chunk) = query.get_single() {
        info!(
            "Minevex voxel chunk ready: {}x{} at {:?}.",
            chunk.size, chunk.size, chunk.coordinates
        );
    }
    info!("Bedrock manifest import is the first resource-pack milestone.");
    info!("Touch HUD ready: movement pad and jump button.");
}
