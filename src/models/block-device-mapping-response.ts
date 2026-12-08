import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsBlockDeviceResponseSchema, type EbsBlockDeviceResponse } from "./ebs-block-device-response.js";

export type BlockDeviceMappingResponse = {
  /** The device name (for example, /dev/sdh or xvdh). */
  deviceName?: string;
  /** The virtual device name. */
  virtualName?: string;
  ebs?: EbsBlockDeviceResponse;
  /** Suppresses the specified device included in the block device mapping. */
  noDevice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockDeviceMappingResponseSchema: Schema<BlockDeviceMappingResponse> =
  s.object<BlockDeviceMappingResponse>(
    {
      deviceName: s.optional(s.string()),
      virtualName: s.optional(s.string()),
      ebs: s.optional(s.lazy(() => ebsBlockDeviceResponseSchema)),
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
