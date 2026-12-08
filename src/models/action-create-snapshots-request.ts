import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { copyTagsFromSourceSchema, type CopyTagsFromSource } from "./copy-tags-from-source.js";
import { instanceSpecificationSchema, type InstanceSpecification } from "./instance-specification.js";
import { locationVariantHpjwpsSchema, type LocationVariantHpjwps } from "./location-variant-hpjwps.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateSnapshotsRequest = {
  /** @default "CreateSnapshots" */
  action?: "CreateSnapshots";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** A description propagated to every snapshot specified by the instance. */
  description?: string;
  instanceSpecification: InstanceSpecification;
  /**
   * Only supported for instances on Outposts. If the source instance is not on an Outpost, omit
   * this parameter. To create the snapshots on the same Outpost as the source instance, specify the
   * ARN of that Outpost. The snapshots must be created on the same Outpost as the instance. To
   * create the snapshots in the parent Region of the Outpost, omit this parameter. For more
   * information, see Create local snapshots from volumes on an Outpost in the Amazon EBS User
   * Guide.
   */
  outpostArn?: string;
  /** Tags to apply to every snapshot specified by the instance. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Copies the tags from the specified volume to corresponding snapshot. */
  copyTagsFromSource?: CopyTagsFromSource;
  /**
   * Only supported for instances in Local Zones. If the source instance is not in a Local Zone,
   * omit this parameter. To create local snapshots in the same Local Zone as the source instance,
   * specify local. To create regional snapshots in the parent Region of the Local Zone, specify
   * regional or omit this parameter. Default value: regional
   */
  location?: LocationVariantHpjwps;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateSnapshotsRequestSchema: Schema<ActionCreateSnapshotsRequest> =
  s.object<ActionCreateSnapshotsRequest>(
    {
      action: s.defaulted(s.literal("CreateSnapshots"), "CreateSnapshots"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      description: s.optional(s.string()),
      instanceSpecification: instanceSpecificationSchema,
      outpostArn: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      copyTagsFromSource: s.optional(s.lazy(() => copyTagsFromSourceSchema)),
      location: s.optional(s.lazy(() => locationVariantHpjwpsSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        description: "Description",
        instanceSpecification: "InstanceSpecification",
        outpostArn: "OutpostArn",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        copyTagsFromSource: "CopyTagsFromSource",
        location: "Location",
      },
    },
    { additionalProperties: s.json() },
  );
