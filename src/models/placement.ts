import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tenancyAmazonElasticComputeCloudFleetApiSchema,
  type TenancyAmazonElasticComputeCloudFleetApi,
} from "./tenancy-amazon-elastic-compute-cloud-fleet-api.js";

export type Placement = {
  /**
   * The ID of the Availability Zone of the instance. On input, you can specify AvailabilityZone or
   * AvailabilityZoneId, but not both. If you specify neither one, Amazon EC2 automatically selects
   * an Availability Zone for you. This parameter is not supported for CreateFleet.
   */
  availabilityZoneId?: string;
  /**
   * The affinity setting for the instance on the Dedicated Host. This parameter is not supported
   * for CreateFleet or ImportInstance.
   */
  affinity?: string;
  /**
   * The name of the placement group that the instance is in. On input, you can specify GroupId or
   * GroupName, but not both.
   */
  groupName?: string;
  /**
   * The number of the partition that the instance is in. Valid only if the placement group strategy
   * is set to partition. This parameter is not supported for CreateFleet.
   */
  partitionNumber?: number;
  /**
   * The ID of the Dedicated Host on which the instance resides. This parameter is not supported for
   * CreateFleet or ImportInstance.
   */
  hostId?: string;
  /**
   * The tenancy of the instance. An instance with a tenancy of dedicated runs on single-tenant
   * hardware. This parameter is not supported for CreateFleet. The host tenancy is not supported
   * for ImportInstance or for T3 instances that are configured for the unlimited CPU credit option.
   */
  tenancy?: TenancyAmazonElasticComputeCloudFleetApi;
  /** Reserved for future use. */
  spreadDomain?: string;
  /**
   * The ARN of the host resource group in which to launch the instances. On input, if you specify
   * this parameter, either omit the Tenancy parameter or set it to host. This parameter is not
   * supported for CreateFleet.
   */
  hostResourceGroupArn?: string;
  /**
   * The ID of the placement group that the instance is in. On input, you can specify GroupId or
   * GroupName, but not both.
   */
  groupId?: string;
  /**
   * The Availability Zone of the instance. On input, you can specify AvailabilityZone or
   * AvailabilityZoneId, but not both. If you specify neither one, Amazon EC2 automatically selects
   * an Availability Zone for you. This parameter is not supported for CreateFleet.
   */
  availabilityZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placementSchema: Schema<Placement> = s.object<Placement>(
  {
    availabilityZoneId: s.optional(s.string()),
    affinity: s.optional(s.string()),
    groupName: s.optional(s.string()),
    partitionNumber: s.optional(s.int()),
    hostId: s.optional(s.string()),
    tenancy: s.optional(s.lazy(() => tenancyAmazonElasticComputeCloudFleetApiSchema)),
    spreadDomain: s.optional(s.string()),
    hostResourceGroupArn: s.optional(s.string()),
    groupId: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    _keysMap: {
      availabilityZoneId: "AvailabilityZoneId",
      affinity: "Affinity",
      groupName: "GroupName",
      partitionNumber: "PartitionNumber",
      hostId: "HostId",
      tenancy: "Tenancy",
      spreadDomain: "SpreadDomain",
      hostResourceGroupArn: "HostResourceGroupArn",
      groupId: "GroupId",
      availabilityZone: "AvailabilityZone",
    },
  },
  { additionalProperties: s.json() },
);
