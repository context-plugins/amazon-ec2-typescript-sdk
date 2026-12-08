import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateSnapshotRequest = {
  /** @default "CreateSnapshot" */
  action?: "CreateSnapshot";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** A description for the snapshot. */
  description?: string;
  /**
   * Only supported for volumes on Outposts. If the source volume is not on an Outpost, omit this
   * parameter. To create the snapshot on the same Outpost as the source volume, specify the ARN of
   * that Outpost. The snapshot must be created on the same Outpost as the volume. To create the
   * snapshot in the parent Region of the Outpost, omit this parameter. For more information, see
   * Create local snapshots from volumes on an Outpost in the Amazon EBS User Guide.
   */
  outpostArn?: string;
  /** The ID of the Amazon EBS volume. */
  volumeId: string;
  /** The tags to apply to the snapshot during creation. */
  tagSpecifications?: TagSpecification[];
  /**
   * Only supported for volumes in Local Zones. If the source volume is not in a Local Zone, omit
   * this parameter. To create a local snapshot in the same Local Zone as the source volume, specify
   * local. To create a regional snapshot in the parent Region of the Local Zone, specify regional
   * or omit this parameter. Default value: regional
   */
  location?: Location;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateSnapshotRequestSchema: Schema<ActionCreateSnapshotRequest> =
  s.object<ActionCreateSnapshotRequest>(
    {
      action: s.defaulted(s.literal("CreateSnapshot"), "CreateSnapshot"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      description: s.optional(s.string()),
      outpostArn: s.optional(s.string()),
      volumeId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      location: s.optional(s.lazy(() => locationSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        description: "Description",
        outpostArn: "OutpostArn",
        volumeId: "VolumeId",
        tagSpecifications: "TagSpecifications",
        location: "Location",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
