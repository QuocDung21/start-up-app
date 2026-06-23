// File hash: 4f1b7be07034bb56264e05a70831809dab0f78becb4b10d527e03c1090ca069d
import { BatteryModuleEvents, BatteryModuleNativeModuleType } from './BatteryModule.generated';

import { requireNativeModule, requireNativeView } from 'expo';

const BatteryModule: BatteryModuleNativeModuleType =
  requireNativeModule<BatteryModuleNativeModuleType>('BatteryModule');

export async function getBatteryLevel() {
  return BatteryModule.getBatteryLevel();
}
