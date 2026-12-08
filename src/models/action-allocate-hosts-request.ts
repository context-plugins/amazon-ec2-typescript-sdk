import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoPlacementSchema, type AutoPlacement } from "./auto-placement.js";
import { hostCpuOptionsRequestSchema, type HostCpuOptionsRequest } from "./host-cpu-options-request.js";
import { hostMaintenanceSchema, type HostMaintenance } from "./host-maintenance.js";
import { hostRecoverySchema, type HostRecovery } from "./host-recovery.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionAllocateHostsRequest = {
  /** @default "AllocateHosts" */
  action?: "AllocateHosts";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Specifies the instance family to be supported by the Dedicated Hosts. If you specify an
   * instance family, the Dedicated Hosts support multiple instance types within that instance
   * family. If you want the Dedicated Hosts to support a specific instance type only, omit this
   * parameter and specify InstanceType instead. You cannot specify InstanceFamily and InstanceType
   * in the same request.
   */
  instanceFamily?: string;
  /** The tags to apply to the Dedicated Host during creation. */
  tagSpecifications?: TagSpecification[];
  /**
   * Indicates whether to enable or disable host recovery for the Dedicated Host. Host recovery is
   * disabled by default. For more information, see Host recovery in the Amazon EC2 User Guide.
   * Default: off
   */
  hostRecovery?: HostRecovery;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Outpost on which to allocate the
   * Dedicated Host. If you specify OutpostArn, you can optionally specify AssetIds. If you are
   * allocating the Dedicated Host in a Region, omit this parameter.
   */
  outpostArn?: string;
  /**
   * Indicates whether to enable or disable host maintenance for the Dedicated Host. For more
   * information, see Host maintenance in the Amazon EC2 User Guide.
   */
  hostMaintenance?: HostMaintenance;
  /**
   * The IDs of the Outpost hardware assets on which to allocate the Dedicated Hosts. Targeting
   * specific hardware assets on an Outpost can help to minimize latency between your workloads.
   * This parameter is supported only if you specify OutpostArn. If you are allocating the Dedicated
   * Hosts in a Region, omit this parameter. If you specify this parameter, you can omit Quantity.
   * In this case, Amazon EC2 allocates a Dedicated Host on each specified hardware asset. If you
   * specify both AssetIds and Quantity, then the value for Quantity must be equal to the number of
   * asset IDs specified.
   */
  assetIds?: string[];
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  cpuOptions?: HostCpuOptionsRequest;
  /**
   * Indicates whether the host accepts any untargeted instance launches that match its instance
   * type configuration, or if it only accepts Host tenancy instance launches that specify its
   * unique host ID. For more information, see Understanding auto-placement and affinity in the
   * Amazon EC2 User Guide. Default: off
   */
  autoPlacement?: AutoPlacement;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /**
   * Specifies the instance type to be supported by the Dedicated Hosts. If you specify an instance
   * type, the Dedicated Hosts support instances of the specified instance type only. If you want
   * the Dedicated Hosts to support multiple instance types in a specific instance family, omit this
   * parameter and specify InstanceFamily instead. You cannot specify InstanceType and
   * InstanceFamily in the same request.
   */
  instanceType?: string;
  /**
   * The number of Dedicated Hosts to allocate to your account with these parameters. If you are
   * allocating the Dedicated Hosts on an Outpost, and you specify AssetIds, you can omit this
   * parameter. In this case, Amazon EC2 allocates a Dedicated Host on each specified hardware
   * asset. If you specify both AssetIds and Quantity, then the value that you specify for Quantity
   * must be equal to the number of asset IDs specified.
   */
  quantity?: number;
  /** The Availability Zone in which to allocate the Dedicated Host. */
  availabilityZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAllocateHostsRequestSchema: Schema<ActionAllocateHostsRequest> =
  s.object<ActionAllocateHostsRequest>(
    {
      action: s.defaulted(s.literal("AllocateHosts"), "AllocateHosts"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceFamily: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      hostRecovery: s.optional(s.lazy(() => hostRecoverySchema)),
      outpostArn: s.optional(s.string()),
      hostMaintenance: s.optional(s.lazy(() => hostMaintenanceSchema)),
      assetIds: s.optional(s.array(s.string())),
      availabilityZoneId: s.optional(s.string()),
      cpuOptions: s.optional(s.lazy(() => hostCpuOptionsRequestSchema)),
      autoPlacement: s.optional(s.lazy(() => autoPlacementSchema)),
      clientToken: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      quantity: s.optional(s.int()),
      availabilityZone: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceFamily: "InstanceFamily",
        tagSpecifications: "TagSpecifications",
        hostRecovery: "HostRecovery",
        outpostArn: "OutpostArn",
        hostMaintenance: "HostMaintenance",
        assetIds: "AssetIds",
        availabilityZoneId: "AvailabilityZoneId",
        cpuOptions: "CpuOptions",
        autoPlacement: "AutoPlacement",
        clientToken: "ClientToken",
        instanceType: "InstanceType",
        quantity: "Quantity",
        availabilityZone: "AvailabilityZone",
      },
    },
    { additionalProperties: s.json() },
  );
