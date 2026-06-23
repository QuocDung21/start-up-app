// File hash: 6ad8c26f9b3694ff643fc3e64abe83183c4af6dc347bc026ac489e75cd0b7471
import React from 'react';

import {
  NativeButtonViewEvents,
  NativeButtonViewNativeModuleType,
  NativeButtonViewProps
} from './NativeButtonView.generated';

import { requireNativeModule, requireNativeView } from 'expo';

const NativeButtonView: NativeButtonViewNativeModuleType =
  requireNativeModule<NativeButtonViewNativeModuleType>('NativeButtonView');

const NativeButton = requireNativeView<NativeButtonViewProps>('NativeButtonView', 'NativeButton');

export default function NativeButtonComponent(props: NativeButtonViewProps) {
  return <NativeButton {...props} />;
}
