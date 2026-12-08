import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ebsInstanceBlockDeviceSpecificationSchema,
  type EbsInstanceBlockDeviceSpecification,
} from "./ebs-instance-block-device-specification.js";

export type InstanceBlockDeviceMappingSpecification = {
  /** The device name. For available device names, see Device names for volumes. */
  deviceName?: string;
  ebs?: EbsInstanceBlockDeviceSpecification;
  /** The virtual device name. */
  virtualName?: string;
  /** Suppresses the specified device included in the block device mapping. */
  noDevice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceBlockDeviceMappingSpecificationSchema: Schema<InstanceBlockDeviceMappingSpecification> =
  s.object<InstanceBlockDeviceMappingSpecification>(
    {
      deviceName: s.optional(s.string()),
      ebs: s.optional(s.lazy(() => ebsInstanceBlockDeviceSpecificationSchema)),
      virtualName: s.optional(s.string()),
      noDevice: s.optional(s.string()),
      _keysMap: {
        deviceName: "DeviceName",
        ebs: "Ebs",
        virtualName: "VirtualName",
        noDevice: "NoDevice",
      },
    },
    { additionalProperties: s.json() },
  );
