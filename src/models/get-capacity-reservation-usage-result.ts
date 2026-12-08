import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceUsageSchema, type InstanceUsage } from "./instance-usage.js";
import {
  interruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApiSchema,
  type InterruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApi,
} from "./interruptible-capacity-allocation-amazon-elastic-compute-cloud-operations-api.js";
import { interruptionInfoSchema, type InterruptionInfo } from "./interruption-info.js";
import { stateActiveSchema, type StateActive } from "./state-active.js";

export type GetCapacityReservationUsageResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** The ID of the Capacity Reservation. */
  capacityReservationId?: string;
  /** The type of instance for which the Capacity Reservation reserves capacity. */
  instanceType?: string;
  /** The number of instances for which the Capacity Reservation reserves capacity. */
  totalInstanceCount?: number;
  /**
   * The remaining capacity. Indicates the number of instances that can be launched in the Capacity
   * Reservation.
   */
  availableInstanceCount?: number;
  /**
   * The current state of the Capacity Reservation. A Capacity Reservation can be in one of the
   * following states: active - The capacity is available for use. expired - The Capacity
   * Reservation expired automatically at the date and time specified in your reservation request.
   * The reserved capacity is no longer available for your use. cancelled - The Capacity Reservation
   * was canceled. The reserved capacity is no longer available for your use. pending - The Capacity
   * Reservation request was successful but the capacity provisioning is still pending. failed - The
   * Capacity Reservation request has failed. A
   */
  state?: StateActive;
  /** Information about the Capacity Reservation usage. */
  instanceUsages?: InstanceUsage[];
  /**
   * Indicates whether the Capacity Reservation is interruptible, meaning instances may be
   * terminated when the owner reclaims capacity.
   */
  interruptible?: boolean;
  interruptibleCapacityAllocation?: InterruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApi;
  interruptionInfo?: InterruptionInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityReservationUsageResultSchema: Schema<GetCapacityReservationUsageResult> =
  s.object<GetCapacityReservationUsageResult>(
    {
      nextToken: s.optional(s.string()),
      capacityReservationId: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      totalInstanceCount: s.optional(s.int()),
      availableInstanceCount: s.optional(s.int()),
      state: s.optional(s.lazy(() => stateActiveSchema)),
      instanceUsages: s.optional(s.array(s.lazy(() => instanceUsageSchema))),
      interruptible: s.optional(s.boolean()),
      interruptibleCapacityAllocation: s.optional(
        s.lazy(() => interruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApiSchema),
      ),
      interruptionInfo: s.optional(s.lazy(() => interruptionInfoSchema)),
      _keysMap: {
        nextToken: "NextToken",
        capacityReservationId: "CapacityReservationId",
        instanceType: "InstanceType",
        totalInstanceCount: "TotalInstanceCount",
        availableInstanceCount: "AvailableInstanceCount",
        state: "State",
        instanceUsages: "InstanceUsages",
        interruptible: "Interruptible",
        interruptibleCapacityAllocation: "InterruptibleCapacityAllocation",
        interruptionInfo: "InterruptionInfo",
      },
    },
    { additionalProperties: s.json() },
  );
