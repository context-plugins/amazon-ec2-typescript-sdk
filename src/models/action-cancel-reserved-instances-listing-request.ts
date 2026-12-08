import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCancelReservedInstancesListingRequest = {
  /** @default "CancelReservedInstancesListing" */
  action?: "CancelReservedInstancesListing";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Reserved Instance listing. */
  reservedInstancesListingId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCancelReservedInstancesListingRequestSchema: Schema<ActionCancelReservedInstancesListingRequest> =
  s.object<ActionCancelReservedInstancesListingRequest>(
    {
      action: s.defaulted(s.literal("CancelReservedInstancesListing"), "CancelReservedInstancesListing"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      reservedInstancesListingId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        reservedInstancesListingId: "ReservedInstancesListingId",
      },
    },
    { additionalProperties: s.json() },
  );
