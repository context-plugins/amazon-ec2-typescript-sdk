import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskImageDescriptionSchema, type DiskImageDescription } from "./disk-image-description.js";
import {
  diskImageVolumeDescriptionSchema,
  type DiskImageVolumeDescription,
} from "./disk-image-volume-description.js";

export type ImportInstanceVolumeDetailItem = {
  /** The Availability Zone where the resulting instance will reside. */
  availabilityZone?: string;
  /** The ID of the Availability Zone where the resulting instance will reside. */
  availabilityZoneId?: string;
  /** The number of bytes converted so far. */
  bytesConverted?: number;
  /** A description of the task. */
  description?: string;
  image?: DiskImageDescription;
  /** The status of the import of this particular disk image. */
  status?: string;
  /** The status information or errors related to the disk image. */
  statusMessage?: string;
  volume?: DiskImageVolumeDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importInstanceVolumeDetailItemSchema: Schema<ImportInstanceVolumeDetailItem> =
  s.object<ImportInstanceVolumeDetailItem>(
    {
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      bytesConverted: s.optional(s.int()),
      description: s.optional(s.string()),
      image: s.optional(s.lazy(() => diskImageDescriptionSchema)),
      status: s.optional(s.string()),
      statusMessage: s.optional(s.string()),
      volume: s.optional(s.lazy(() => diskImageVolumeDescriptionSchema)),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        bytesConverted: "BytesConverted",
        description: "Description",
        image: "Image",
        status: "Status",
        statusMessage: "StatusMessage",
        volume: "Volume",
      },
    },
    { additionalProperties: s.json() },
  );
