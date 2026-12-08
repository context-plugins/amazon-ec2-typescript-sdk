import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allowsMultipleInstanceTypesSchema,
  type AllowsMultipleInstanceTypes,
} from "./allows-multiple-instance-types.js";
import { autoPlacementHostSchema, type AutoPlacementHost } from "./auto-placement-host.js";
import { availableCapacitySchema, type AvailableCapacity } from "./available-capacity.js";
import { hostCpuOptionsSchema, type HostCpuOptions } from "./host-cpu-options.js";
import { hostInstanceSchema, type HostInstance } from "./host-instance.js";
import { hostMaintenanceHostSchema, type HostMaintenanceHost } from "./host-maintenance-host.js";
import { hostPropertiesSchema, type HostProperties } from "./host-properties.js";
import { hostRecoveryHostSchema, type HostRecoveryHost } from "./host-recovery-host.js";
import { stateHostSchema, type StateHost } from "./state-host.js";
import { tagSchema, type Tag } from "./tag.js";

export type Host = {
  /** Whether auto-placement is on or off. */
  autoPlacement?: AutoPlacementHost;
  /** The Availability Zone of the Dedicated Host. */
  availabilityZone?: string;
  availableCapacity?: AvailableCapacity;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /** The ID of the Dedicated Host. */
  hostId?: string;
  hostProperties?: HostProperties;
  /**
   * The reservation ID of the Dedicated Host. This returns a null response if the Dedicated Host
   * doesn't have an associated reservation.
   */
  hostReservationId?: string;
  /** The IDs and instance type that are currently running on the Dedicated Host. */
  instances?: HostInstance[];
  /** The Dedicated Host's state. */
  state?: StateHost;
  /** The time that the Dedicated Host was allocated. */
  allocationTime?: Date;
  /** The time that the Dedicated Host was released. */
  releaseTime?: Date;
  /** Any tags assigned to the Dedicated Host. */
  tags?: Tag[];
  /** Indicates whether host recovery is enabled or disabled for the Dedicated Host. */
  hostRecovery?: HostRecoveryHost;
  /**
   * Indicates whether the Dedicated Host supports multiple instance types of the same instance
   * family. If the value is on, the Dedicated Host supports multiple instance types in the instance
   * family. If the value is off, the Dedicated Host supports a single instance type only.
   */
  allowsMultipleInstanceTypes?: AllowsMultipleInstanceTypes;
  /** The ID of the Amazon Web Services account that owns the Dedicated Host. */
  ownerId?: string;
  /** The ID of the Availability Zone in which the Dedicated Host is allocated. */
  availabilityZoneId?: string;
  /**
   * Indicates whether the Dedicated Host is in a host resource group. If
   * memberOfServiceLinkedResourceGroup is true, the host is in a host resource group; otherwise, it
   * is not.
   */
  memberOfServiceLinkedResourceGroup?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Outpost on which the Dedicated Host
   * is allocated.
   */
  outpostArn?: string;
  /** Indicates whether host maintenance is enabled or disabled for the Dedicated Host. */
  hostMaintenance?: HostMaintenanceHost;
  /** The ID of the Outpost hardware asset on which the Dedicated Host is allocated. */
  assetId?: string;
  cpuOptions?: HostCpuOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostSchema: Schema<Host> = s.object<Host>(
  {
    autoPlacement: s.optional(s.lazy(() => autoPlacementHostSchema)),
    availabilityZone: s.optional(s.string()),
    availableCapacity: s.optional(s.lazy(() => availableCapacitySchema)),
    clientToken: s.optional(s.string()),
    hostId: s.optional(s.string()),
    hostProperties: s.optional(s.lazy(() => hostPropertiesSchema)),
    hostReservationId: s.optional(s.string()),
    instances: s.optional(s.array(s.lazy(() => hostInstanceSchema))),
    state: s.optional(s.lazy(() => stateHostSchema)),
    allocationTime: s.optional(s.dateTime()),
    releaseTime: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    hostRecovery: s.optional(s.lazy(() => hostRecoveryHostSchema)),
    allowsMultipleInstanceTypes: s.optional(s.lazy(() => allowsMultipleInstanceTypesSchema)),
    ownerId: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    memberOfServiceLinkedResourceGroup: s.optional(s.boolean()),
    outpostArn: s.optional(s.string()),
    hostMaintenance: s.optional(s.lazy(() => hostMaintenanceHostSchema)),
    assetId: s.optional(s.string()),
    cpuOptions: s.optional(s.lazy(() => hostCpuOptionsSchema)),
    _keysMap: {
      autoPlacement: "AutoPlacement",
      availabilityZone: "AvailabilityZone",
      availableCapacity: "AvailableCapacity",
      clientToken: "ClientToken",
      hostId: "HostId",
      hostProperties: "HostProperties",
      hostReservationId: "HostReservationId",
      instances: "Instances",
      state: "State",
      allocationTime: "AllocationTime",
      releaseTime: "ReleaseTime",
      tags: "Tags",
      hostRecovery: "HostRecovery",
      allowsMultipleInstanceTypes: "AllowsMultipleInstanceTypes",
      ownerId: "OwnerId",
      availabilityZoneId: "AvailabilityZoneId",
      memberOfServiceLinkedResourceGroup: "MemberOfServiceLinkedResourceGroup",
      outpostArn: "OutpostArn",
      hostMaintenance: "HostMaintenance",
      assetId: "AssetId",
      cpuOptions: "CpuOptions",
    },
  },
  { additionalProperties: s.json() },
);
