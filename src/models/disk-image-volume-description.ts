import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiskImageVolumeDescription = {
  /** The volume identifier. */
  id?: string;
  /** The size of the volume, in GiB. */
  size?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskImageVolumeDescriptionSchema: Schema<DiskImageVolumeDescription> =
  s.object<DiskImageVolumeDescription>(
    {
      id: s.optional(s.string()),
      size: s.optional(s.int()),
      _keysMap: {
        id: "Id",
        size: "Size",
      },
    },
    { additionalProperties: s.json() },
  );
