import { getBatteryLevel } from "./BatteryModule";

export async function getBatteryPercentage(): Promise<number | null> {
  const level = await getBatteryLevel();

  if (!Number.isFinite(level) || level < 0) {
    return null;
  }

  return Math.round(Math.min(level, 1) * 100);
}
