mod resource_pack;

use bevy::prelude::*;

#[bevy_main]
fn main() {
    App::new()
        .add_plugins(DefaultPlugins)
        .add_systems(Startup, (setup_scene, report_resource_pack_support))
        .run();
}

fn setup_scene(
    mut commands: Commands,
    mut meshes: ResMut<Assets<Mesh>>,
    mut materials: ResMut<Assets<StandardMaterial>>,
) {
    commands.spawn((
        Camera3d::default(),
        Transform::from_xyz(10.0, 12.0, 16.0).looking_at(Vec3::ZERO, Vec3::Y),
    ));
    commands.spawn((
        DirectionalLight { illuminance: 12_000.0, shadows_enabled: true, ..default() },
        Transform::from_xyz(5.0, 10.0, 5.0).looking_at(Vec3::ZERO, Vec3::Y),
    ));

    let grass = materials.add(StandardMaterial {
        base_color: Color::srgb(0.28, 0.62, 0.24),
        perceptual_roughness: 1.0,
        ..default()
    });
    let dirt = materials.add(StandardMaterial {
        base_color: Color::srgb(0.42, 0.27, 0.16),
        perceptual_roughness: 1.0,
        ..default()
    });
    let cube = meshes.add(Cuboid::new(1.0, 1.0, 1.0));

    for x in -6..=6 {
        for z in -6..=6 {
            commands.spawn((Mesh3d(cube.clone()), MeshMaterial3d(grass.clone()), Transform::from_xyz(x as f32, 0.0, z as f32)));
            commands.spawn((Mesh3d(cube.clone()), MeshMaterial3d(dirt.clone()), Transform::from_xyz(x as f32, -1.0, z as f32)));
        }
    }
}

fn report_resource_pack_support() {
    info!("Minevex Android build started.");
    info!("Bedrock manifest import is the first resource-pack milestone.");
}