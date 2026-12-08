import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskImageDetailSchema, type DiskImageDetail } from "./disk-image-detail.js";
import { volumeDetailSchema, type VolumeDetail } from "./volume-detail.js";

export type ImportVolumeRequest = {
  /**
   * The ID of the Availability Zone for the resulting EBS volume. Either AvailabilityZone or
   * AvailabilityZoneId must be specified, but not both.
   */
  availabilityZoneId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The Availability Zone for the resulting EBS volume. Either AvailabilityZone or
   * AvailabilityZoneId must be specified, but not both.
   */
  availabilityZone?: string;
  image: DiskImageDetail;
  /** A description of the volume. */
  description?: string;
  volume: VolumeDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importVolumeRequestSchema: Schema<ImportVolumeRequest> = s.object<ImportVolumeRequest>(
  {
    availabilityZoneId: s.optional(s.string()),
    dryRun: s.optional(s.boolean()),
    availabilityZone: s.optional(s.string()),
    image: diskImageDetailSchema,
    description: s.optional(s.string()),
    volume: volumeDetailSchema,
    _keysMap: {
      availabilityZoneId: "AvailabilityZoneId",
      dryRun: "DryRun",
      availabilityZone: "AvailabilityZone",
      image: "Image",
      description: "Description",
      volume: "Volume",
    },
  },
  { additionalProperties: s.json() },
);
