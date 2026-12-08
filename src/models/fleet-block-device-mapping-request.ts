import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetEbsBlockDeviceRequestSchema,
  type FleetEbsBlockDeviceRequest,
} from "./fleet-ebs-block-device-request.js";

export type FleetBlockDeviceMappingRequest = {
  /** The device name (for example, /dev/sdh or xvdh). */
  deviceName?: string;
  /**
   * The virtual device name (ephemeralN). Instance store volumes are numbered starting from 0. An
   * instance type with 2 available instance store volumes can specify mappings for ephemeral0 and
   * ephemeral1. The number of available instance store volumes depends on the instance type. After
   * you connect to the instance, you must mount the volume. NVMe instance store volumes are
   * automatically enumerated and assigned a device name. Including them in your block device
   * mapping has no effect. Constraints: For M3 instances, you must specify instance store volumes
   * in the block device mapping for the instance.
   */
  virtualName?: string;
  ebs?: FleetEbsBlockDeviceRequest;
  /**
   * To omit the device from the block device mapping, specify an empty string. When this property
   * is specified, the device is removed from the block device mapping regardless of the assigned
   * value.
   */
  noDevice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetBlockDeviceMappingRequestSchema: Schema<FleetBlockDeviceMappingRequest> =
  s.object<FleetBlockDeviceMappingRequest>(
    {
      deviceName: s.optional(s.string()),
      virtualName: s.optional(s.string()),
      ebs: s.optional(s.lazy(() => fleetEbsBlockDeviceRequestSchema)),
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
