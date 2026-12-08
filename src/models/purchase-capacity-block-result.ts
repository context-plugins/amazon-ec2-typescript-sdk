import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityBlockSchema, type CapacityBlock } from "./capacity-block.js";
import {
  capacityReservationAmazonElasticComputeCloudOperationsApiSchema,
  type CapacityReservationAmazonElasticComputeCloudOperationsApi,
} from "./capacity-reservation-amazon-elastic-compute-cloud-operations-api.js";

export type PurchaseCapacityBlockResult = {
  capacityReservation?: CapacityReservationAmazonElasticComputeCloudOperationsApi;
  /** The Capacity Block. */
  capacityBlocks?: CapacityBlock[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseCapacityBlockResultSchema: Schema<PurchaseCapacityBlockResult> =
  s.object<PurchaseCapacityBlockResult>(
    {
      capacityReservation: s.optional(
        s.lazy(() => capacityReservationAmazonElasticComputeCloudOperationsApiSchema),
      ),
      capacityBlocks: s.optional(s.array(s.lazy(() => capacityBlockSchema))),
      _keysMap: {
        capacityReservation: "CapacityReservation",
        capacityBlocks: "CapacityBlocks",
      },
    },
    { additionalProperties: s.json() },
  );
