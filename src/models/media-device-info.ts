import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaDeviceMemoryInfoSchema, type MediaDeviceMemoryInfo } from "./media-device-memory-info.js";

export type MediaDeviceInfo = {
  /** The number of media accelerators for the instance type. */
  count?: number;
  /** The name of the media accelerator. */
  name?: string;
  /** The manufacturer of the media accelerator. */
  manufacturer?: string;
  memoryInfo?: MediaDeviceMemoryInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaDeviceInfoSchema: Schema<MediaDeviceInfo> = s.object<MediaDeviceInfo>(
  {
    count: s.optional(s.int()),
    name: s.optional(s.string()),
    manufacturer: s.optional(s.string()),
    memoryInfo: s.optional(s.lazy(() => mediaDeviceMemoryInfoSchema)),
    _keysMap: {
      count: "Count",
      name: "Name",
      manufacturer: "Manufacturer",
      memoryInfo: "MemoryInfo",
    },
  },
  { additionalProperties: s.json() },
);
