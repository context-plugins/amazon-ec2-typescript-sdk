import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interruptionTypeSchema, type InterruptionType } from "./interruption-type.js";
import { statusPendingSchema, type StatusPending } from "./status-pending.js";
import { zeroSizePreferenceSchema, type ZeroSizePreference } from "./zero-size-preference.js";

export type InterruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApi = {
  /** The current number of instances allocated to the interruptible reservation. */
  instanceCount?: number;
  /**
   * After your modify request, the requested number of instances allocated to interruptible
   * reservation.
   */
  targetInstanceCount?: number;
  /** The current status of the allocation (updating during reclamation, active when complete). */
  status?: StatusPending;
  /** The ID of the interruptible Capacity Reservation created from the allocation. */
  interruptibleCapacityReservationId?: string;
  /** The type of interruption policy applied to the interruptible reservation. */
  interruptionType?: InterruptionType;
  /**
   * Specifies how Amazon EC2 handles the interruptible Capacity Reservation when you reduce its
   * allocation to zero instances. A value of retain keeps the interruptible Capacity Reservation
   * active at zero capacity so that you can allocate instances to it again later. A value of
   * default cancels the interruptible Capacity Reservation and returns the capacity to your source
   * Capacity Reservation.
   */
  zeroSizePreference?: ZeroSizePreference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApiSchema: Schema<InterruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApi> =
  s.object<InterruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApi>(
    {
      instanceCount: s.optional(s.int()),
      targetInstanceCount: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusPendingSchema)),
      interruptibleCapacityReservationId: s.optional(s.string()),
      interruptionType: s.optional(s.lazy(() => interruptionTypeSchema)),
      zeroSizePreference: s.optional(s.lazy(() => zeroSizePreferenceSchema)),
      _keysMap: {
        instanceCount: "InstanceCount",
        targetInstanceCount: "TargetInstanceCount",
        status: "Status",
        interruptibleCapacityReservationId: "InterruptibleCapacityReservationId",
        interruptionType: "InterruptionType",
        zeroSizePreference: "ZeroSizePreference",
      },
    },
    { additionalProperties: s.json() },
  );
