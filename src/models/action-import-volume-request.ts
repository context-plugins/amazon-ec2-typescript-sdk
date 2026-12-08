import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskImageDetailSchema, type DiskImageDetail } from "./disk-image-detail.js";
import { volumeDetailSchema, type VolumeDetail } from "./volume-detail.js";

export type ActionImportVolumeRequest = {
  /** @default "ImportVolume" */
  action?: "ImportVolume";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionImportVolumeRequestSchema: Schema<ActionImportVolumeRequest> =
  s.object<ActionImportVolumeRequest>(
    {
      action: s.defaulted(s.literal("ImportVolume"), "ImportVolume"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      availabilityZoneId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      availabilityZone: s.optional(s.string()),
      image: diskImageDetailSchema,
      description: s.optional(s.string()),
      volume: volumeDetailSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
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
