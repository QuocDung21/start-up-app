internal import ExpoModulesCore
import UIKit

class BatteryModule: Module {
    public func definition() -> ModuleDefinition {
        Name("BatteryModule")

        AsyncFunction("getBatteryLevel") { () -> Double in
            return self.readBatteryLevel()
        }
    }

    private func readBatteryLevel() -> Double {
        #if targetEnvironment(simulator)
            // iOS Simulator does not expose a real battery level.
            return 0.73
        #else
            return DispatchQueue.main.sync {
                UIDevice.current.isBatteryMonitoringEnabled = true
                return Double(UIDevice.current.batteryLevel)
            }
        #endif
    }
}
