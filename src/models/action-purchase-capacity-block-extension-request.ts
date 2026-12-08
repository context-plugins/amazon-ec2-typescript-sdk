import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionPurchaseCapacityBlockExtensionRequest = {
  /** @default "PurchaseCapacityBlockExtension" */
  action?: "PurchaseCapacityBlockExtension";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Capacity Block extension offering to purchase. */
  capacityBlockExtensionOfferingId: string;
  /** The ID of the Capacity reservation to be extended. */
  capacityReservationId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPurchaseCapacityBlockExtensionRequestSchema: Schema<ActionPurchaseCapacityBlockExtensionRequest> =
  s.object<ActionPurchaseCapacityBlockExtensionRequest>(
    {
      action: s.defaulted(s.literal("PurchaseCapacityBlockExtension"), "PurchaseCapacityBlockExtension"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityBlockExtensionOfferingId: s.string(),
      capacityReservationId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityBlockExtensionOfferingId: "CapacityBlockExtensionOfferingId",
        capacityReservationId: "CapacityReservationId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
