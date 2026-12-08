import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskImageDetailSchema, type DiskImageDetail } from "./disk-image-detail.js";
import { volumeDetailSchema, type VolumeDetail } from "./volume-detail.js";

export type DiskImage = {
  /** A description of the disk image. */
  description?: string;
  image?: DiskImageDetail;
  volume?: VolumeDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskImageSchema: Schema<DiskImage> = s.object<DiskImage>(
  {
    description: s.optional(s.string()),
    image: s.optional(s.lazy(() => diskImageDetailSchema)),
    volume: s.optional(s.lazy(() => volumeDetailSchema)),
    _keysMap: {
      description: "Description",
      image: "Image",
      volume: "Volume",
    },
  },
  { additionalProperties: s.json() },
);
