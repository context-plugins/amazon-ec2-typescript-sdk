import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VolumeDetail = {
  /** The size of the volume, in GiB. */
  size: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeDetailSchema: Schema<VolumeDetail> = s.object<VolumeDetail>(
  {
    size: s.int(),
    _keysMap: {
      size: "Size",
    },
  },
  { additionalProperties: s.json() },
);
