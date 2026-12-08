import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { affinitySchema, type Affinity } from "./affinity.js";
import { tenancyHostSchema, type TenancyHost } from "./tenancy-host.js";

export type ActionModifyInstancePlacementRequest = {
  /** @default "ModifyInstancePlacement" */
  action?: "ModifyInstancePlacement";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The name of the placement group in which to place the instance. For spread placement groups,
   * the instance must have a tenancy of default. For cluster and partition placement groups, the
   * instance must have a tenancy of default or dedicated. To remove an instance from a placement
   * group, specify an empty string ("").
   */
  groupName?: string;
  /**
   * The number of the partition in which to place the instance. Valid only if the placement group
   * strategy is set to partition.
   */
  partitionNumber?: number;
  /**
   * The ARN of the host resource group in which to place the instance. The instance must have a
   * tenancy of host to specify this parameter.
   */
  hostResourceGroupArn?: string;
  /**
   * The Group Id of a placement group. You must specify the Placement Group Group Id to launch an
   * instance in a shared placement group.
   */
  groupId?: string;
  /** The ID of the instance that you are modifying. */
  instanceId: string;
  /**
   * The tenancy for the instance. For T3 instances, you must launch the instance on a Dedicated
   * Host to use a tenancy of host. You can't change the tenancy from host to dedicated or default.
   * Attempting to make one of these unsupported tenancy changes results in an InvalidRequest error
   * code.
   */
  tenancy?: TenancyHost;
  /**
   * The affinity setting for the instance. For more information, see Host affinity in the Amazon
   * EC2 User Guide.
   */
  affinity?: Affinity;
  /** The ID of the Dedicated Host with which to associate the instance. */
  hostId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstancePlacementRequestSchema: Schema<ActionModifyInstancePlacementRequest> =
  s.object<ActionModifyInstancePlacementRequest>(
    {
      action: s.defaulted(s.literal("ModifyInstancePlacement"), "ModifyInstancePlacement"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      groupName: s.optional(s.string()),
      partitionNumber: s.optional(s.int()),
      hostResourceGroupArn: s.optional(s.string()),
      groupId: s.optional(s.string()),
      instanceId: s.string(),
      tenancy: s.optional(s.lazy(() => tenancyHostSchema)),
      affinity: s.optional(s.lazy(() => affinitySchema)),
      hostId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        groupName: "GroupName",
        partitionNumber: "PartitionNumber",
        hostResourceGroupArn: "HostResourceGroupArn",
        groupId: "GroupId",
        instanceId: "InstanceId",
        tenancy: "Tenancy",
        affinity: "Affinity",
        hostId: "HostId",
      },
    },
    { additionalProperties: s.json() },
  );
