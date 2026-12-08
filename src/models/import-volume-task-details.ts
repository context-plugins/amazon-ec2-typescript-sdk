import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskImageDescriptionSchema, type DiskImageDescription } from "./disk-image-description.js";
import {
  diskImageVolumeDescriptionSchema,
  type DiskImageVolumeDescription,
} from "./disk-image-volume-description.js";

export type ImportVolumeTaskDetails = {
  /** The Availability Zone where the resulting volume will reside. */
  availabilityZone?: string;
  /** The ID of the Availability Zone where the resulting volume will reside. */
  availabilityZoneId?: string;
  /** The number of bytes converted so far. */
  bytesConverted?: number;
  /** The description you provided when starting the import volume task. */
  description?: string;
  image?: DiskImageDescription;
  volume?: DiskImageVolumeDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importVolumeTaskDetailsSchema: Schema<ImportVolumeTaskDetails> =
  s.object<ImportVolumeTaskDetails>(
    {
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      bytesConverted: s.optional(s.int()),
      description: s.optional(s.string()),
      image: s.optional(s.lazy(() => diskImageDescriptionSchema)),
      volume: s.optional(s.lazy(() => diskImageVolumeDescriptionSchema)),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        bytesConverted: "BytesConverted",
        description: "Description",
        image: "Image",
        volume: "Volume",
      },
    },
    { additionalProperties: s.json() },
  );
