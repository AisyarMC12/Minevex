mod resource_pack;

use bevy::{
    asset::RenderAssetUsages,
    prelude::*,
    render::mesh::PrimitiveTopology,
};

const CHUNK_SIZE: i32 = 16;

#[derive(Component)]
struct VoxelChunk {
    coordinates: IVec3,
    size: i32,
}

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

    let chunk_mesh = build_flat_chunk_mesh(CHUNK_SIZE);
    commands.spawn((
        Mesh3d(meshes.add(chunk_mesh)),
        MeshMaterial3d(grass),
        Transform::from_xyz(0.0, -1.0, 0.0),
        VoxelChunk {
            coordinates: IVec3::ZERO,
            size: CHUNK_SIZE,
        },
    ));
}

fn build_flat_chunk_mesh(size: i32) -> Mesh {
    let mut positions: Vec<[f32; 3]> = Vec::new();
    let mut normals: Vec<[f32; 3]> = Vec::new();
    let mut uvs: Vec<[f32; 2]> = Vec::new();
    let mut indices: Vec<u32> = Vec::new();

    // Merge the top faces of all surface blocks into one mesh.
    for x in 0..size {
        for z in 0..size {
            push_quad(
                &mut positions,
                &mut normals,
                &mut uvs,
                &mut indices,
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

    // Add the exposed dirt sides around the chunk perimeter.
    let s = size as f32;
    let side_faces = [
        ([[0.0, 0.0, 0.0], [s, 0.0, 0.0], [s, 1.0, 0.0], [0.0, 1.0, 0.0]], [0.0, 0.0, -1.0]),
        ([[s, 0.0, s], [0.0, 0.0, s], [0.0, 1.0, s], [s, 1.0, s]], [0.0, 0.0, 1.0]),
        ([[0.0, 0.0, s], [0.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 1.0, s]], [-1.0, 0.0, 0.0]),
        ([[s, 0.0, 0.0], [s, 0.0, s], [s, 1.0, s], [s, 1.0, 0.0]], [1.0, 0.0, 0.0]),
    ];

    for (corners, normal) in side_faces {
        push_quad(
            &mut positions,
            &mut normals,
            &mut uvs,
            &mut indices,
            corners,
            normal,
        );
    }

    let mut mesh = Mesh::new(
        PrimitiveTopology::TriangleList,
        RenderAssetUsages::default(),
    );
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
}
