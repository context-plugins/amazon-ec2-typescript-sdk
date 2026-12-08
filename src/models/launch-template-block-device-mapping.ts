import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateEbsBlockDeviceSchema,
  type LaunchTemplateEbsBlockDevice,
} from "./launch-template-ebs-block-device.js";

export type LaunchTemplateBlockDeviceMapping = {
  /** The device name. */
  deviceName?: string;
  /** The virtual device name (ephemeralN). */
  virtualName?: string;
  ebs?: LaunchTemplateEbsBlockDevice;
  /** To omit the device from the block device mapping, specify an empty string. */
  noDevice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateBlockDeviceMappingSchema: Schema<LaunchTemplateBlockDeviceMapping> =
  s.object<LaunchTemplateBlockDeviceMapping>(
    {
      deviceName: s.optional(s.string()),
      virtualName: s.optional(s.string()),
      ebs: s.optional(s.lazy(() => launchTemplateEbsBlockDeviceSchema)),
      noDevice: s.optional(s.string()),
      _keysMap: {
        deviceName: "DeviceName",
        virtualName: "VirtualName",
        ebs: "Ebs",
        noDevice: "NoDevice",
      },
    },
    { additionalProperties: s.json() },
  );
