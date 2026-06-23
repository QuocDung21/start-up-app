// File hash: ce87dc3eb2ff00ae75ae784f0e417aaa069b4b6a42c1a5ea454a2159112c4c90
import React from 'react';

import {
  NativeMapView,
  NativeMapViewEvents,
  NativeMapViewNativeModuleType,
  NativeMapViewProps
} from './NativeMapView.generated';

import { requireNativeModule, requireNativeView } from 'expo';

const NativeMapView: NativeMapViewNativeModuleType =
  requireNativeModule<NativeMapViewNativeModuleType>('NativeMapView');

const NativeMapView = requireNativeView<NativeMapViewProps>('NativeMapView', 'NativeMapView');

export default function NativeMapViewComponent(props: NativeMapViewProps) {
  return <NativeMapView {...props} />;
}
