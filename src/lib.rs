mod resource_pack;

use bevy::{
    asset::RenderAssetUsages,
    render::render_resource::{Extent3d, TextureDimension, TextureFormat},
    diagnostic::{DiagnosticsStore, FrameTimeDiagnosticsPlugin},
    prelude::*,
    render::mesh::PrimitiveTopology,
};

const CHUNK_SIZE: i32 = 128;
const MOVE_SPEED: f32 = 4.0;
const CAMERA_SENSITIVITY: f32 = 0.008;
const CAMERA_DISTANCE: f32 = 9.5;
use std::sync::{mpsc::{self, Receiver, Sender}, Mutex};

#[derive(Resource)]
struct CameraLookState {
    yaw: f32,
    pitch: f32,
}

#[derive(Resource, Default)]
struct TouchInputState { movement: Vec2, camera_delta: Vec2, jump: bool }

#[derive(Resource)]
struct SkinImportChannel { tx: Sender<Result<Vec<u8>, String>>, rx: Mutex<Receiver<Result<Vec<u8>, String>>> }

#[derive(Resource, Default)]
struct ActiveSkin { rgba: Option<Vec<u8>>, width: u32, height: u32 }

#[derive(Component)]
struct ImportSkinButton;

#[derive(Component)]
struct SkinStatusText;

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
        Self { yaw: 0.56, pitch: 0.62 }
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
        .init_resource::<TouchInputState>()
        .init_resource::<ActiveSkin>()
        .insert_resource({ let (tx, rx) = mpsc::channel(); SkinImportChannel { tx, rx: Mutex::new(rx) } })
        .init_resource::<CameraMode>()
        .add_plugins(FrameTimeDiagnosticsPlugin::default())
        .add_systems(Startup, (setup_menu, report_resource_pack_support))
        .add_systems(Update, (start_game, toggle_resource_packs, import_skin, poll_skin_import, read_touch_input, move_player, camera_look, follow_player, toggle_camera_mode, update_fps))
        .run();
}

fn spawn_game_world(
    commands: &mut Commands,
    meshes: &mut Assets<Mesh>,
    materials: &mut Assets<StandardMaterial>,
    images: &mut Assets<Image>,
    skin: &ActiveSkin,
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
    let skin_texture = skin.rgba.as_ref().map(|rgba| images.add(Image::new(Extent3d { width: skin.width, height: skin.height, depth_or_array_layers: 1 }, TextureDimension::D2, rgba.clone(), TextureFormat::Rgba8UnormSrgb, RenderAssetUsages::default())));
    let player_material = materials.add(StandardMaterial { base_color: if skin_texture.is_some() { Color::WHITE } else { Color::srgb(0.25, 0.65, 0.95) }, base_color_texture: skin_texture, perceptual_roughness: 0.85, ..default() });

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
            panel.spawn((Button, ImportSkinButton, Node { width: Val::Percent(100.0), height: Val::Px(52.0), justify_content: JustifyContent::Center, align_items: AlignItems::Center, ..default() }, BackgroundColor(Color::srgba(0.72, 0.86, 1.0, 0.20)), BorderRadius::all(Val::Px(16.0))))
                .with_children(|button| { button.spawn((Text::new("IMPORT SKIN PNG"), TextFont { font_size: 17.0, ..default() }, TextColor(Color::WHITE))); });
            panel.spawn((Text::new("Skin belum dipilih • 64×64 / 128×128"), SkinStatusText, TextFont { font_size: 12.0, ..default() }, TextColor(Color::srgba(0.82, 0.9, 1.0, 0.72))));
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

fn import_skin(
    buttons: Query<&Interaction, (Changed<Interaction>, With<ImportSkinButton>)>,
    channel: Res<SkinImportChannel>,
) {
    if !buttons.iter().any(|i| *i == Interaction::Pressed) { return; }
    let tx = channel.tx.clone();
    let result = robius_file_picker::FileDialog::new()
        .add_filter("Minecraft skin PNG", &["png"])
        .set_title("Choose Minecraft skin")
        .pick_image(move |picked| {
            let bytes = picked
                .map_err(|e| e.to_string())
                .and_then(|file| file.ok_or_else(|| "No file selected".to_string()))
                .and_then(|file| file.read_bytes().map_err(|e| e.to_string()));
            let _ = tx.send(bytes);
        });
    if let Err(error) = result { warn!("Could not open skin picker: {error}"); }
}

fn poll_skin_import(
    channel: Res<SkinImportChannel>,
    mut skin: ResMut<ActiveSkin>,
    mut labels: Query<&mut Text, With<SkinStatusText>>,
) {
    let Ok(rx) = channel.rx.lock() else { return; };
    let Ok(result) = rx.try_recv() else { return; };
    let message = match result {
        Ok(bytes) => match image::load_from_memory(&bytes) {
            Ok(image) => {
                let (width, height) = (image.width(), image.height());
                if width != height || !matches!(width, 64 | 128) {
                    "Format tidak valid: gunakan PNG 64x64 atau 128x128".to_string()
                } else {
                    skin.rgba = Some(image.to_rgba8().into_raw());
                    skin.width = width;
                    skin.height = height;
                    format!("Skin terpasang • {width}x{height} PNG")
                }
            },
            Err(_) => "Gagal membaca PNG skin".to_string(),
        },
        Err(error) => format!("Skin tidak diimpor: {error}"),
    };
    if let Ok(mut label) = labels.get_single_mut() { **label = message; }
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
    mut images: ResMut<Assets<Image>>,
    skin: Res<ActiveSkin>,
) {
    if started.0 || !buttons.iter().any(|interaction| *interaction == Interaction::Pressed) { return; }
    started.0 = true;
    spawn_game_world(&mut commands, &mut meshes, &mut materials, &mut images, &skin);
    setup_touch_controls(&mut commands);
    for entity in &menu { commands.entity(entity).despawn_recursive(); }
    for entity in &menu_camera { commands.entity(entity).despawn(); }
}

fn setup_touch_controls(commands: &mut Commands) {
    spawn_control(commands, "▲", TouchControl::Forward, 82.0, 116.0, 58.0);
    spawn_control(commands, "▼", TouchControl::Back, 82.0, 0.0, 58.0);
    spawn_control(commands, "◀", TouchControl::Left, 20.0, 58.0, 58.0);
    spawn_control(commands, "▶", TouchControl::Right, 144.0, 58.0, 58.0);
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
    touch_input: Res<TouchInputState>,
    state: Res<CameraLookState>,
    controls: Query<(&Interaction, &TouchControl), With<Button>>,
    mut player: Query<&mut Transform, With<Player>>,
) {
    if !started.0 { return; }
    let Ok(mut transform) = player.get_single_mut() else {
        return;
    };

    let jump = touch_input.jump || controls.iter().any(|(i, c)| *i == Interaction::Pressed && matches!(c, TouchControl::Jump));
    let input = touch_input.movement.clamp_length_max(1.0);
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
    mut input: ResMut<TouchInputState>,
) {
    input.movement = Vec2::ZERO;
    input.camera_delta = Vec2::ZERO;
    input.jump = false;
    if !started.0 { return; }
    let Ok(window) = windows.get_single() else { return; };
    let h = window.height();
    let center = Vec2::new(111.0, h - 100.0);
    for touch in touches.iter() {
        let p = touch.position();
        let local = p - center;
        if p.x < window.width() * 0.43 && p.y > h - 210.0 {
            if local.y > 18.0 && local.y < 90.0 && local.x.abs() < 43.0 { input.movement.y += 1.0; }
            if local.y < -18.0 && local.y > -90.0 && local.x.abs() < 43.0 { input.movement.y -= 1.0; }
            if local.x < -18.0 && local.x > -90.0 && local.y.abs() < 43.0 { input.movement.x -= 1.0; }
            if local.x > 18.0 && local.x < 90.0 && local.y.abs() < 43.0 { input.movement.x += 1.0; }
        } else if p.x > window.width() * 0.72 && p.y > h - 150.0 {
            input.jump = true;
        } else if p.x > window.width() * 0.43 {
            input.camera_delta += touch.delta();
        }
    }
    input.movement = input.movement.clamp_length_max(1.0);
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
    touch_input: Res<TouchInputState>,
    mut state: ResMut<CameraLookState>,
) {
    if !started.0 { return; }
    state.yaw -= touch_input.camera_delta.x * CAMERA_SENSITIVITY;
    state.pitch = (state.pitch + touch_input.camera_delta.y * CAMERA_SENSITIVITY).clamp(-0.35, 1.15);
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
