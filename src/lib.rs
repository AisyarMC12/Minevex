mod resource_pack;

use bevy::{
    asset::RenderAssetUsages,
    diagnostic::{DiagnosticsStore, FrameTimeDiagnosticsPlugin},
    prelude::*,
    render::mesh::PrimitiveTopology,
};

const CHUNK_SIZE: i32 = 128;
const MOVE_SPEED: f32 = 4.0;
const CAMERA_SENSITIVITY: f32 = 0.008;
const CAMERA_DISTANCE: f32 = 9.5;
const JOYSTICK_RADIUS: f32 = 68.0;

#[derive(Resource)]
struct CameraLookState {
    last_position: Option<Vec2>,
    yaw: f32,
    pitch: f32,
}

#[derive(Resource, Default)]
struct MovementStick(Vec2);

#[derive(Resource, Default)]
struct CameraMode(bool);

#[derive(Component)]
struct FpsText;

#[derive(Component)]
struct CameraModeButton;

#[derive(Component)]
struct GameCamera;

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

#[derive(Resource, Default)]
struct GameStarted(bool);

#[derive(Component)]
struct MainMenuRoot;

#[derive(Component)]
struct MenuCamera;

#[derive(Component)]
struct StartGameButton;

#[derive(Component)]
struct OpenResourcePacksButton;
#[derive(Component)]
struct CloseResourcePacksButton;
#[derive(Component)]
struct ResourcePacksPanel;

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
        .init_resource::<GameStarted>()
        .init_resource::<MovementStick>()
        .init_resource::<CameraMode>()
        .add_plugins(FrameTimeDiagnosticsPlugin::default())
        .add_systems(Startup, (setup_menu, report_resource_pack_support))
        .add_systems(Update, (start_game, toggle_resource_packs, read_touch_input, move_player, camera_look, follow_player, toggle_camera_mode, update_fps))
        .run();
}

fn spawn_game_world(
    commands: &mut Commands,
    meshes: &mut Assets<Mesh>,
    materials: &mut Assets<StandardMaterial>,
) {
    commands.spawn((
        Camera3d::default(),
        GameCamera,
        Transform::from_xyz(68.0, 74.0, 83.0).looking_at(Vec3::new(63.5, 0.0, 63.5), Vec3::Y),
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
        Transform::from_xyz(63.5, 0.9, 63.5),
        Player,
    ));
}


fn setup_menu(mut commands: Commands) {
    // Match the window clear color to the menu background so the first rendered
    // frame never flashes the default black/transparent clear color.
    let menu_background = Color::srgb(0.025, 0.055, 0.09);
    commands.insert_resource(ClearColor(menu_background));
    commands.spawn((Camera2d, MenuCamera));
    commands.spawn((
        MainMenuRoot,
        Node {
            width: Val::Percent(100.0),
            height: Val::Percent(100.0),
            justify_content: JustifyContent::Center,
            align_items: AlignItems::Center,
            ..default()
        },
        BackgroundColor(Color::srgb(0.025, 0.055, 0.09)),
    )).with_children(|root| {
        root.spawn((
            Node {
                width: Val::Px(540.0),
                max_width: Val::Percent(88.0),
                padding: UiRect::axes(Val::Px(34.0), Val::Px(28.0)),
                flex_direction: FlexDirection::Column,
                align_items: AlignItems::Center,
                row_gap: Val::Px(16.0),
                border: UiRect::all(Val::Px(1.5)),
                ..default()
            },
            BackgroundColor(Color::srgba(0.72, 0.88, 1.0, 0.12)),
            BorderColor(Color::srgba(0.85, 0.95, 1.0, 0.34)),
            BorderRadius::all(Val::Px(28.0)),
        )).with_children(|panel| {
            panel.spawn((Text::new("MINEVEX"), TextFont { font_size: 48.0, ..default() }, TextColor(Color::srgb(0.88, 0.96, 1.0))));
            panel.spawn((Text::new("BUILD • EXPLORE • SURVIVE"), TextFont { font_size: 13.0, ..default() }, TextColor(Color::srgba(0.78, 0.9, 1.0, 0.82))));
            panel.spawn((Text::new("OFFLINE VOXEL SANDBOX"), TextFont { font_size: 16.0, ..default() }, TextColor(Color::srgb(0.65, 0.86, 0.98))));
            panel.spawn((
                Button,
                StartGameButton,
                Node { width: Val::Percent(100.0), height: Val::Px(58.0), justify_content: JustifyContent::Center, align_items: AlignItems::Center, margin: UiRect::top(Val::Px(12.0)), ..default() },
                BackgroundColor(Color::srgba(0.35, 0.72, 0.96, 0.72)),
                BorderRadius::all(Val::Px(18.0)),
            )).with_children(|button| {
                button.spawn((Text::new("PLAY  →"), TextFont { font_size: 21.0, ..default() }, TextColor(Color::WHITE)));
            });
            panel.spawn((
                Button,
                OpenResourcePacksButton,
                Node { width: Val::Percent(100.0), height: Val::Px(52.0), justify_content: JustifyContent::Center, align_items: AlignItems::Center, ..default() },
                BackgroundColor(Color::srgba(0.72, 0.86, 1.0, 0.16)),
                BorderRadius::all(Val::Px(16.0)),
            )).with_children(|button| {
                button.spawn((Text::new("RESOURCE PACKS"), TextFont { font_size: 17.0, ..default() }, TextColor(Color::srgb(0.86, 0.94, 1.0))));
            });
            panel.spawn((Text::new("Touch controls  •  Landscape mode"), TextFont { font_size: 12.0, ..default() }, TextColor(Color::srgba(0.82, 0.9, 1.0, 0.65))));
        });
    });

    commands.spawn((
        ResourcePacksPanel,
        Visibility::Hidden,
        Node { position_type: PositionType::Absolute, width: Val::Percent(100.0), height: Val::Percent(100.0), justify_content: JustifyContent::Center, align_items: AlignItems::Center, ..default() },
        BackgroundColor(Color::srgba(0.01, 0.025, 0.05, 0.94)),
    )).with_children(|root| {
        root.spawn((
            Node { width: Val::Px(540.0), max_width: Val::Percent(88.0), padding: UiRect::all(Val::Px(28.0)), flex_direction: FlexDirection::Column, align_items: AlignItems::Center, row_gap: Val::Px(16.0), ..default() },
            BackgroundColor(Color::srgba(0.55, 0.75, 0.95, 0.14)),
            BorderRadius::all(Val::Px(24.0)),
        )).with_children(|panel| {
            panel.spawn((Text::new("RESOURCE PACKS"), TextFont { font_size: 30.0, ..default() }, TextColor(Color::WHITE)));
            panel.spawn((Text::new("Pack manager belum tersedia. Import .mcpack/.zip dan pemasangan tekstur belum didukung build ini."), TextFont { font_size: 15.0, ..default() }, TextColor(Color::srgb(0.82, 0.9, 1.0))));
            panel.spawn((Button, CloseResourcePacksButton, Node { width: Val::Percent(100.0), height: Val::Px(50.0), justify_content: JustifyContent::Center, align_items: AlignItems::Center, ..default() }, BackgroundColor(Color::srgba(0.35, 0.72, 0.96, 0.72)), BorderRadius::all(Val::Px(16.0))))
                .with_children(|button| { button.spawn((Text::new("BACK"), TextFont { font_size: 18.0, ..default() }, TextColor(Color::WHITE))); });
        });
    });
}

fn toggle_resource_packs(
    open_buttons: Query<&Interaction, (Changed<Interaction>, With<OpenResourcePacksButton>)>,
    close_buttons: Query<&Interaction, (Changed<Interaction>, With<CloseResourcePacksButton>)>,
    mut panels: Query<&mut Visibility, With<ResourcePacksPanel>>,
) {
    let open = open_buttons.iter().any(|i| *i == Interaction::Pressed);
    let close = close_buttons.iter().any(|i| *i == Interaction::Pressed);
    if open || close {
        if let Ok(mut visibility) = panels.get_single_mut() {
            *visibility = if open { Visibility::Visible } else { Visibility::Hidden };
        }
    }
}

fn start_game(
    mut commands: Commands,
    buttons: Query<&Interaction, (Changed<Interaction>, With<StartGameButton>)>,
    menu: Query<Entity, With<MainMenuRoot>>,
    menu_camera: Query<Entity, With<MenuCamera>>, 
    mut started: ResMut<GameStarted>,
    mut meshes: ResMut<Assets<Mesh>>,
    mut materials: ResMut<Assets<StandardMaterial>>,
) {
    if started.0 || !buttons.iter().any(|interaction| *interaction == Interaction::Pressed) { return; }
    started.0 = true;
    spawn_game_world(&mut commands, &mut meshes, &mut materials);
    setup_touch_controls(&mut commands);
    for entity in &menu { commands.entity(entity).despawn_recursive(); }
    for entity in &menu_camera { commands.entity(entity).despawn(); }
}

fn setup_touch_controls(commands: &mut Commands) {
    commands.spawn((
        Node { position_type: PositionType::Absolute, left: Val::Px(42.0), bottom: Val::Px(34.0), width: Val::Px(136.0), height: Val::Px(136.0), justify_content: JustifyContent::Center, align_items: AlignItems::Center, ..default() },
        BackgroundColor(Color::srgba(0.65, 0.82, 0.95, 0.16)),
        BorderRadius::MAX,
        BorderColor(Color::srgba(0.85, 0.95, 1.0, 0.3)),
    )).with_children(|base| {
        base.spawn((Node { width: Val::Px(54.0), height: Val::Px(54.0), ..default() }, BackgroundColor(Color::srgba(0.82, 0.93, 1.0, 0.42)), BorderRadius::MAX));
    });
    spawn_control(commands, "JUMP", TouchControl::Jump, 0.0, 0.0, 82.0);
    commands.spawn((
        Node { position_type: PositionType::Absolute, top: Val::Px(18.0), left: Val::Px(18.0), padding: UiRect::axes(Val::Px(12.0), Val::Px(7.0)), ..default() },
        BackgroundColor(Color::srgba(0.02, 0.05, 0.09, 0.42)),
        BorderRadius::all(Val::Px(12.0)),
    )).with_children(|p| { p.spawn((Text::new("FPS --"), FpsText, TextFont { font_size: 16.0, ..default() }, TextColor(Color::WHITE))); });
    commands.spawn((
        Button, CameraModeButton,
        Node { position_type: PositionType::Absolute, top: Val::Px(18.0), right: Val::Px(22.0), width: Val::Px(116.0), height: Val::Px(48.0), justify_content: JustifyContent::Center, align_items: AlignItems::Center, ..default() },
        BackgroundColor(Color::srgba(0.65, 0.82, 0.95, 0.28)),
        BorderRadius::all(Val::Px(14.0)),
    )).with_children(|p| { p.spawn((Text::new("CAMERA"), TextFont { font_size: 15.0, ..default() }, TextColor(Color::WHITE))); });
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
    started: Res<GameStarted>,
    time: Res<Time>,
    stick: Res<MovementStick>,
    state: Res<CameraLookState>,
    controls: Query<(&Interaction, &TouchControl), With<Button>>,
    mut player: Query<&mut Transform, With<Player>>,
) {
    if !started.0 { return; }
    let Ok(mut transform) = player.get_single_mut() else {
        return;
    };

    let mut jump = false;
    for (interaction, control) in &controls {
        if *interaction == Interaction::Pressed && matches!(control, TouchControl::Jump) { jump = true; }
    }
    let input = stick.0.clamp_length_max(1.0);
    let forward = Vec3::new(-state.yaw.sin(), 0.0, -state.yaw.cos());
    let right = Vec3::new(state.yaw.cos(), 0.0, -state.yaw.sin());
    let direction = (forward * input.y + right * input.x).clamp_length_max(1.0);
    if direction.length_squared() > 0.0001 {
        transform.translation += direction * MOVE_SPEED * time.delta_secs();
        transform.rotation = Quat::from_rotation_y(direction.x.atan2(-direction.z));
    }
    if jump && transform.translation.y <= 0.91 {
        transform.translation.y = 2.4;
    } else if transform.translation.y > 0.91 {
        transform.translation.y = (transform.translation.y - 5.5 * time.delta_secs()).max(0.9);
    }

    transform.translation.x = transform.translation.x.clamp(0.5, CHUNK_SIZE as f32 - 0.5);
    transform.translation.z = transform.translation.z.clamp(0.5, CHUNK_SIZE as f32 - 0.5);
}

fn read_touch_input(
    started: Res<GameStarted>,
    touches: Res<Touches>,
    windows: Query<&Window>,
    mut stick: ResMut<MovementStick>,
) {
    if !started.0 { stick.0 = Vec2::ZERO; return; }
    let Ok(window) = windows.get_single() else { return; };
    let center = Vec2::new(110.0, window.height() - 102.0);
    let mut value = Vec2::ZERO;
    for touch in touches.iter() {
        let p = touch.position();
        if p.x < window.width() * 0.43 && p.y > window.height() * 0.48 {
            value = (p - center) / JOYSTICK_RADIUS;
            break;
        }
    }
    stick.0 = value.clamp_length_max(1.0);
}

fn toggle_camera_mode(
    buttons: Query<&Interaction, (Changed<Interaction>, With<CameraModeButton>)>,
    mut mode: ResMut<CameraMode>,
) {
    if buttons.iter().any(|i| *i == Interaction::Pressed) { mode.0 = !mode.0; }
}

fn update_fps(
    diagnostics: Res<DiagnosticsStore>,
    mut labels: Query<&mut Text, With<FpsText>>,
) {
    let Ok(mut text) = labels.get_single_mut() else { return; };
    if let Some(fps) = diagnostics.get(&FrameTimeDiagnosticsPlugin::FPS).and_then(|d| d.smoothed()) {
        **text = format!("FPS {:.0}", fps);
    }
}

fn camera_look(
    started: Res<GameStarted>,
    touches: Res<Touches>,
    windows: Query<&Window>,
    mut state: ResMut<CameraLookState>,
) {
    if !started.0 { state.last_position = None; return; }
    let Ok(window) = windows.get_single() else { return; };
    // Reserve the left side for movement; drag on the right to orbit.
    let active_touch = touches.iter()
        .find(|touch| touch.position().x > window.width() * 0.43);
    if let Some(touch) = active_touch {
        let position = touch.position();
        if let Some(previous) = state.last_position {
            let delta = position - previous;
            state.yaw -= delta.x * CAMERA_SENSITIVITY;
            state.pitch = (state.pitch + delta.y * CAMERA_SENSITIVITY)
                .clamp(-0.35, 1.15);
        }
        state.last_position = Some(position);
    } else {
        state.last_position = None;
    }
}

fn follow_player(
    started: Res<GameStarted>,
    player: Query<&Transform, With<Player>>,
    mut camera: Query<&mut Transform, (With<GameCamera>, Without<Player>)>,
    state: Res<CameraLookState>,
    mode: Res<CameraMode>,
) {
    if !started.0 { return; }
    let Ok(player) = player.get_single() else { return; };
    let Ok(mut camera) = camera.get_single_mut() else { return; };
    let target = player.translation + Vec3::Y * 0.65;
    let distance = if mode.0 { 0.15 } else { CAMERA_DISTANCE };
    let horizontal = distance * state.pitch.cos();
    let offset = Vec3::new(
        state.yaw.sin() * horizontal,
        distance * state.pitch.sin() + if mode.0 { 1.55 } else { 1.5 },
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
