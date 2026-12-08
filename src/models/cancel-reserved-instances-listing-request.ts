import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelReservedInstancesListingRequest = {
  /** The ID of the Reserved Instance listing. */
  reservedInstancesListingId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelReservedInstancesListingRequestSchema: Schema<CancelReservedInstancesListingRequest> =
  s.object<CancelReservedInstancesListingRequest>(
    {
      reservedInstancesListingId: s.string(),
      _keysMap: {
        reservedInstancesListingId: "ReservedInstancesListingId",
      },
    },
    { additionalProperties: s.json() },
  );
