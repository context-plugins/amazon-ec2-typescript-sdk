import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedInstanceLimitPriceSchema,
  type ReservedInstanceLimitPrice,
} from "./reserved-instance-limit-price.js";

export type PurchaseReservedInstancesOfferingRequest = {
  /** The number of Reserved Instances to purchase. */
  instanceCount: number;
  /** The ID of the Reserved Instance offering to purchase. */
  reservedInstancesOfferingId: string;
  /**
   * The time at which to purchase the Reserved Instance, in UTC format (for example,
   * YYYY-MM-DDTHH:MM:SSZ).
   */
  purchaseTime?: Date;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  limitPrice?: ReservedInstanceLimitPrice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseReservedInstancesOfferingRequestSchema: Schema<PurchaseReservedInstancesOfferingRequest> =
  s.object<PurchaseReservedInstancesOfferingRequest>(
    {
      instanceCount: s.int(),
      reservedInstancesOfferingId: s.string(),
      purchaseTime: s.optional(s.dateTime()),
      dryRun: s.optional(s.boolean()),
      limitPrice: s.optional(s.lazy(() => reservedInstanceLimitPriceSchema)),
      _keysMap: {
        instanceCount: "InstanceCount",
        reservedInstancesOfferingId: "ReservedInstancesOfferingId",
        purchaseTime: "PurchaseTime",
        dryRun: "DryRun",
        limitPrice: "LimitPrice",
      },
    },
    { additionalProperties: s.json() },
  );
