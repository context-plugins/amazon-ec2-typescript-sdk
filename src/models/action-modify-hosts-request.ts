import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoPlacementVariantQpcettSchema,
  type AutoPlacementVariantQpcett,
} from "./auto-placement-variant-qpcett.js";
import { hostMaintenanceSchema, type HostMaintenance } from "./host-maintenance.js";
import {
  hostRecoveryVariantQeumlySchema,
  type HostRecoveryVariantQeumly,
} from "./host-recovery-variant-qeumly.js";

export type ActionModifyHostsRequest = {
  /** @default "ModifyHosts" */
  action?: "ModifyHosts";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Indicates whether to enable or disable host recovery for the Dedicated Host. For more
   * information, see Host recovery in the Amazon EC2 User Guide.
   */
  hostRecovery?: HostRecoveryVariantQeumly;
  /**
   * Specifies the instance type to be supported by the Dedicated Host. Specify this parameter to
   * modify a Dedicated Host to support only a specific instance type. If you want to modify a
   * Dedicated Host to support multiple instance types in its current instance family, omit this
   * parameter and specify InstanceFamily instead. You cannot specify InstanceType and
   * InstanceFamily in the same request.
   */
  instanceType?: string;
  /**
   * Specifies the instance family to be supported by the Dedicated Host. Specify this parameter to
   * modify a Dedicated Host to support multiple instance types within its current instance family.
   * If you want to modify a Dedicated Host to support a specific instance type only, omit this
   * parameter and specify InstanceType instead. You cannot specify InstanceFamily and InstanceType
   * in the same request.
   */
  instanceFamily?: string;
  /**
   * Indicates whether to enable or disable host maintenance for the Dedicated Host. For more
   * information, see Host maintenance in the Amazon EC2 User Guide.
   */
  hostMaintenance?: HostMaintenance;
  /** The IDs of the Dedicated Hosts to modify. */
  hostIds: string[];
  /** Specify whether to enable or disable auto-placement. */
  autoPlacement?: AutoPlacementVariantQpcett;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyHostsRequestSchema: Schema<ActionModifyHostsRequest> =
  s.object<ActionModifyHostsRequest>(
    {
      action: s.defaulted(s.literal("ModifyHosts"), "ModifyHosts"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      hostRecovery: s.optional(s.lazy(() => hostRecoveryVariantQeumlySchema)),
      instanceType: s.optional(s.string()),
      instanceFamily: s.optional(s.string()),
      hostMaintenance: s.optional(s.lazy(() => hostMaintenanceSchema)),
      hostIds: s.array(s.string()),
      autoPlacement: s.optional(s.lazy(() => autoPlacementVariantQpcettSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        hostRecovery: "HostRecovery",
        instanceType: "InstanceType",
        instanceFamily: "InstanceFamily",
        hostMaintenance: "HostMaintenance",
        hostIds: "HostIds",
        autoPlacement: "AutoPlacement",
      },
    },
    { additionalProperties: s.json() },
  );
