// macOS-native integrations: Launch Services, file-type icons, Quick Look preview,
// mouse back/forward navigation, and traffic-light positioning.
pub mod icons;
pub mod launch;
pub mod mouse_nav;
pub mod preview;
#[cfg(target_os = "macos")]
pub mod traffic_lights;
