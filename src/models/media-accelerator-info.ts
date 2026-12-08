import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaDeviceInfoSchema, type MediaDeviceInfo } from "./media-device-info.js";

export type MediaAcceleratorInfo = {
  /** Describes the media accelerators for the instance type. */
  accelerators?: MediaDeviceInfo[];
  /** The total size of the memory for the media accelerators for the instance type, in MiB. */
  totalMediaMemoryInMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaAcceleratorInfoSchema: Schema<MediaAcceleratorInfo> = s.object<MediaAcceleratorInfo>(
  {
    accelerators: s.optional(s.array(s.lazy(() => mediaDeviceInfoSchema))),
    totalMediaMemoryInMiB: s.optional(s.int()),
    _keysMap: {
      accelerators: "Accelerators",
      totalMediaMemoryInMiB: "TotalMediaMemoryInMiB",
    },
  },
  { additionalProperties: s.json() },
);
