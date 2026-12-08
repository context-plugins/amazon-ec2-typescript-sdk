import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  zeroSizePreferenceVariantWscznvSchema,
  type ZeroSizePreferenceVariantWscznv,
} from "./zero-size-preference-variant-wscznv.js";

export type ActionCreateInterruptibleCapacityReservationAllocationRequest = {
  /** @default "CreateInterruptibleCapacityReservationAllocation" */
  action?: "CreateInterruptibleCapacityReservationAllocation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The ID of the source Capacity Reservation from which to create the interruptible Capacity
   * Reservation. Your Capacity Reservation must be in active state with no end date set and have
   * available capacity for allocation.
   */
  capacityReservationId: string;
  /**
   * The number of instances to allocate from your source reservation. You can only allocate
   * available instances (also called unused capacity).
   */
  instanceCount: number;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response.
   */
  dryRun?: boolean;
  /** The tags to apply to the interruptible Capacity Reservation during creation. */
  tagSpecifications?: TagSpecification[];
  /**
   * Specifies the behavior for the interruptible Capacity Reservation when you reduce its
   * allocation to zero instances. Specify retain to keep the interruptible Capacity Reservation
   * active at zero capacity so that you can allocate instances to it again later. Specify default
   * to cancel the interruptible Capacity Reservation and return the capacity to your source
   * Capacity Reservation. The default value is default.
   */
  zeroSizePreference?: ZeroSizePreferenceVariantWscznv;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateInterruptibleCapacityReservationAllocationRequestSchema: Schema<ActionCreateInterruptibleCapacityReservationAllocationRequest> =
  s.object<ActionCreateInterruptibleCapacityReservationAllocationRequest>(
    {
      action: s.defaulted(
        s.literal("CreateInterruptibleCapacityReservationAllocation"),
        "CreateInterruptibleCapacityReservationAllocation",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationId: s.string(),
      instanceCount: s.int(),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      zeroSizePreference: s.optional(s.lazy(() => zeroSizePreferenceVariantWscznvSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationId: "CapacityReservationId",
        instanceCount: "InstanceCount",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
        zeroSizePreference: "ZeroSizePreference",
      },
    },
    { additionalProperties: s.json() },
  );
