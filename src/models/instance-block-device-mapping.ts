import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsInstanceBlockDeviceSchema, type EbsInstanceBlockDevice } from "./ebs-instance-block-device.js";

export type InstanceBlockDeviceMapping = {
  /** The device name. */
  deviceName?: string;
  ebs?: EbsInstanceBlockDevice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceBlockDeviceMappingSchema: Schema<InstanceBlockDeviceMapping> =
  s.object<InstanceBlockDeviceMapping>(
    {
      deviceName: s.optional(s.string()),
      ebs: s.optional(s.lazy(() => ebsInstanceBlockDeviceSchema)),
      _keysMap: {
        deviceName: "DeviceName",
        ebs: "Ebs",
      },
    },
    { additionalProperties: s.json() },
  );
