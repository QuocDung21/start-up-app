package app

import android.content.Context
import android.os.BatteryManager
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class BatteryModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("BatteryModule")

    AsyncFunction("getBatteryLevel") {
      val context = appContext.reactContext ?: return@AsyncFunction -1.0
      val batteryManager =
        context.getSystemService(Context.BATTERY_SERVICE) as? BatteryManager
          ?: return@AsyncFunction -1.0
      val percentage =
        batteryManager.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)

      if (percentage < 0) -1.0 else percentage / 100.0
    }
  }
}
