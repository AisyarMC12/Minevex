use serde::Deserialize;
use std::{fs::File, io::Read, path::Path};
use zip::ZipArchive;

#[derive(Debug, Clone, Deserialize)]
pub struct PackManifest {
    pub format_version: u32,
    pub header: PackHeader,
    #[serde(default)]
    pub modules: Vec<PackModule>,
}

#[derive(Debug, Clone, Deserialize)]
pub struct PackHeader {
    pub name: String,
    #[serde(default)]
    pub description: String,
    pub uuid: String,
    pub version: [u32; 3],
    #[serde(default)]
    pub min_engine_version: Option<[u32; 3]>,
}

#[derive(Debug, Clone, Deserialize)]
pub struct PackModule {
    #[serde(rename = "type")]
    pub module_type: String,
    pub uuid: String,
    pub version: [u32; 3],
}

/// Read and validate the manifest at the root of a Bedrock `.mcpack` or `.zip` archive.
/// This first importer milestone does not yet load textures, geometry, or animations.
pub fn load_manifest(path: impl AsRef<Path>) -> Result<PackManifest, Box<dyn std::error::Error>> {
    let file = File::open(path)?;
    let mut archive = ZipArchive::new(file)?;
    let mut manifest_file = archive.by_name("manifest.json")?;
    let mut json = String::new();
    manifest_file.read_to_string(&mut json)?;
    let manifest: PackManifest = serde_json::from_str(&json)?;
    Ok(manifest)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn manifest_types_keep_bedrock_field_names() {
        let json = r#"{
            "format_version": 2,
            "header": {
                "name": "Example Pack",
                "description": "Test",
                "uuid": "00000000-0000-0000-0000-000000000001",
                "version": [1, 0, 0],
                "min_engine_version": [1, 20, 0]
            },
            "modules": [{
                "type": "resources",
                "uuid": "00000000-0000-0000-0000-000000000002",
                "version": [1, 0, 0]
            }]
        }"#;
        let manifest: PackManifest = serde_json::from_str(json).unwrap();
        assert_eq!(manifest.header.name, "Example Pack");
        assert_eq!(manifest.modules[0].module_type, "resources");
    }
}