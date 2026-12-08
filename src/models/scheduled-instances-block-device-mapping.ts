import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledInstancesEbsSchema, type ScheduledInstancesEbs } from "./scheduled-instances-ebs.js";

export type ScheduledInstancesBlockDeviceMapping = {
  /** The device name (for example, /dev/sdh or xvdh). */
  deviceName?: string;
  ebs?: ScheduledInstancesEbs;
  /** To omit the device from the block device mapping, specify an empty string. */
  noDevice?: string;
  /**
   * The virtual device name (ephemeralN). Instance store volumes are numbered starting from 0. An
   * instance type with two available instance store volumes can specify mappings for ephemeral0 and
   * ephemeral1. The number of available instance store volumes depends on the instance type. After
   * you connect to the instance, you must mount the volume. Constraints: For M3 instances, you must
   * specify instance store volumes in the block device mapping for the instance. When you launch an
   * M3 instance, we ignore any instance store volumes specified in the block device mapping for the
   * AMI.
   */
  virtualName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstancesBlockDeviceMappingSchema: Schema<ScheduledInstancesBlockDeviceMapping> =
  s.object<ScheduledInstancesBlockDeviceMapping>(
    {
      deviceName: s.optional(s.string()),
      ebs: s.optional(s.lazy(() => scheduledInstancesEbsSchema)),
      noDevice: s.optional(s.string()),
      virtualName: s.optional(s.string()),
      _keysMap: {
        deviceName: "DeviceName",
        ebs: "Ebs",
        noDevice: "NoDevice",
        virtualName: "VirtualName",
      },
    },
    { additionalProperties: s.json() },
  );
