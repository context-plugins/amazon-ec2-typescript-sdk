import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tenancyLaunchTemplatePlacementSchema,
  type TenancyLaunchTemplatePlacement,
} from "./tenancy-launch-template-placement.js";

export type LaunchTemplatePlacementAmazonElasticComputeCloudOperationsApi = {
  /** The Availability Zone of the instance. */
  availabilityZone?: string;
  /** The ID of the Availability Zone of the instance. */
  availabilityZoneId?: string;
  /** The affinity setting for the instance on the Dedicated Host. */
  affinity?: string;
  /** The name of the placement group for the instance. */
  groupName?: string;
  /** The ID of the Dedicated Host for the instance. */
  hostId?: string;
  /**
   * The tenancy of the instance. An instance with a tenancy of dedicated runs on single-tenant
   * hardware.
   */
  tenancy?: TenancyLaunchTemplatePlacement;
  /** Reserved for future use. */
  spreadDomain?: string;
  /** The ARN of the host resource group in which to launch the instances. */
  hostResourceGroupArn?: string;
  /**
   * The number of the partition the instance should launch in. Valid only if the placement group
   * strategy is set to partition.
   */
  partitionNumber?: number;
  /**
   * The Group ID of the placement group. You must specify the Placement Group Group ID to launch an
   * instance in a shared placement group.
   */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplatePlacementAmazonElasticComputeCloudOperationsApiSchema: Schema<LaunchTemplatePlacementAmazonElasticComputeCloudOperationsApi> =
  s.object<LaunchTemplatePlacementAmazonElasticComputeCloudOperationsApi>(
    {
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      affinity: s.optional(s.string()),
      groupName: s.optional(s.string()),
      hostId: s.optional(s.string()),
      tenancy: s.optional(s.lazy(() => tenancyLaunchTemplatePlacementSchema)),
      spreadDomain: s.optional(s.string()),
      hostResourceGroupArn: s.optional(s.string()),
      partitionNumber: s.optional(s.int()),
      groupId: s.optional(s.string()),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        affinity: "Affinity",
        groupName: "GroupName",
        hostId: "HostId",
        tenancy: "Tenancy",
        spreadDomain: "SpreadDomain",
        hostResourceGroupArn: "HostResourceGroupArn",
        partitionNumber: "PartitionNumber",
        groupId: "GroupId",
      },
    },
    { additionalProperties: s.json() },
  );
