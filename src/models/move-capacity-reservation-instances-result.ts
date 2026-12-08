import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationAmazonElasticComputeCloudOperationsApiSchema,
  type CapacityReservationAmazonElasticComputeCloudOperationsApi,
} from "./capacity-reservation-amazon-elastic-compute-cloud-operations-api.js";

export type MoveCapacityReservationInstancesResult = {
  sourceCapacityReservation?: CapacityReservationAmazonElasticComputeCloudOperationsApi;
  destinationCapacityReservation?: CapacityReservationAmazonElasticComputeCloudOperationsApi;
  /**
   * The number of instances that were moved from the source Capacity Reservation to the destination
   * Capacity Reservation.
   */
  instanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const moveCapacityReservationInstancesResultSchema: Schema<MoveCapacityReservationInstancesResult> =
  s.object<MoveCapacityReservationInstancesResult>(
    {
      sourceCapacityReservation: s.optional(
        s.lazy(() => capacityReservationAmazonElasticComputeCloudOperationsApiSchema),
      ),
      destinationCapacityReservation: s.optional(
        s.lazy(() => capacityReservationAmazonElasticComputeCloudOperationsApiSchema),
      ),
      instanceCount: s.optional(s.int()),
      _keysMap: {
        sourceCapacityReservation: "SourceCapacityReservation",
        destinationCapacityReservation: "DestinationCapacityReservation",
        instanceCount: "InstanceCount",
      },
    },
    { additionalProperties: s.json() },
  );
