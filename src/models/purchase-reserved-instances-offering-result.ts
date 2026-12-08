import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PurchaseReservedInstancesOfferingResult = {
  /**
   * The IDs of the purchased Reserved Instances. If your purchase crosses into a discounted pricing
   * tier, the final Reserved Instances IDs might change. For more information, see Crossing pricing
   * tiers in the Amazon EC2 User Guide.
   */
  reservedInstancesId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseReservedInstancesOfferingResultSchema: Schema<PurchaseReservedInstancesOfferingResult> =
  s.object<PurchaseReservedInstancesOfferingResult>(
    {
      reservedInstancesId: s.optional(s.string()),
      _keysMap: {
        reservedInstancesId: "ReservedInstancesId",
      },
    },
    { additionalProperties: s.json() },
  );
