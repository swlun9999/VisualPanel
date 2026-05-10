import ExpoModulesCore
import ARKit

public class LiDarScannerModule: Module {
  public func definition() -> ModuleDefinition {
    Name("LiDarScannerModule")

    Function("checkDeviceCapability") { () -> Bool in
      // Actual ARKit LiDAR check migrated from legacy VisualPanel
      return ARWorldTrackingConfiguration.supportsSceneReconstruction(.mesh)
    }
  }
}
