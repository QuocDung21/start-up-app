// File hash: f7df8af024989fe94cfd73d01027b0dd8f0f15c974dd74cb0d7b3df637d6883d
import {
  VisionBoundingBoxRecord,
  VisionBarcodeRecord,
  VisionTextRecord,
  VisionScanResultRecord,
  NativeVisionScannerEvents,
  NativeVisionScannerNativeModuleType
} from './NativeVisionScanner.generated';

import { requireNativeModule, requireNativeView } from 'expo';

const NativeVisionScanner: NativeVisionScannerNativeModuleType =
  requireNativeModule<NativeVisionScannerNativeModuleType>('NativeVisionScanner');

export async function scanImage(imageUri: string) {
  return NativeVisionScanner.scanImage(imageUri);
}
export async function scanBarcodes(imageUri: string) {
  return NativeVisionScanner.scanBarcodes(imageUri);
}
export async function recognizeText(imageUri: string) {
  return NativeVisionScanner.recognizeText(imageUri);
}
