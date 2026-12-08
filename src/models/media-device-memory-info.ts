import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MediaDeviceMemoryInfo = {
  /** The size of the memory available to each media accelerator, in MiB. */
  sizeInMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaDeviceMemoryInfoSchema: Schema<MediaDeviceMemoryInfo> = s.object<MediaDeviceMemoryInfo>(
  {
    sizeInMiB: s.optional(s.int()),
    _keysMap: {
      sizeInMiB: "SizeInMiB",
    },
  },
  { additionalProperties: s.json() },
);
