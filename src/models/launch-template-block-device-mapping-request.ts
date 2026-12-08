import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateEbsBlockDeviceRequestSchema,
  type LaunchTemplateEbsBlockDeviceRequest,
} from "./launch-template-ebs-block-device-request.js";

export type LaunchTemplateBlockDeviceMappingRequest = {
  /** The device name (for example, /dev/sdh or xvdh). */
  deviceName?: string;
  /**
   * The virtual device name (ephemeralN). Instance store volumes are numbered starting from 0. An
   * instance type with 2 available instance store volumes can specify mappings for ephemeral0 and
   * ephemeral1. The number of available instance store volumes depends on the instance type. After
   * you connect to the instance, you must mount the volume.
   */
  virtualName?: string;
  ebs?: LaunchTemplateEbsBlockDeviceRequest;
  /** To omit the device from the block device mapping, specify an empty string. */
  noDevice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateBlockDeviceMappingRequestSchema: Schema<LaunchTemplateBlockDeviceMappingRequest> =
  s.object<LaunchTemplateBlockDeviceMappingRequest>(
    {
      deviceName: s.optional(s.string()),
      virtualName: s.optional(s.string()),
      ebs: s.optional(s.lazy(() => launchTemplateEbsBlockDeviceRequestSchema)),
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
