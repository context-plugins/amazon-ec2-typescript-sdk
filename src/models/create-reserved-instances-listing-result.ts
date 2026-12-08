import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedInstancesListingSchema,
  type ReservedInstancesListing,
} from "./reserved-instances-listing.js";

export type CreateReservedInstancesListingResult = {
  /** Information about the Standard Reserved Instance listing. */
  reservedInstancesListings?: ReservedInstancesListing[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReservedInstancesListingResultSchema: Schema<CreateReservedInstancesListingResult> =
  s.object<CreateReservedInstancesListingResult>(
    {
      reservedInstancesListings: s.optional(s.array(s.lazy(() => reservedInstancesListingSchema))),
      _keysMap: {
        reservedInstancesListings: "ReservedInstancesListings",
      },
    },
    { additionalProperties: s.json() },
  );
