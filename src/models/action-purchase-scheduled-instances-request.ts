import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { purchaseRequestSchema, type PurchaseRequest } from "./purchase-request.js";

export type ActionPurchaseScheduledInstancesRequest = {
  /** @default "PurchaseScheduledInstances" */
  action?: "PurchaseScheduledInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier that ensures the idempotency of the request. For more
   * information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The purchase requests. */
  purchaseRequests: PurchaseRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPurchaseScheduledInstancesRequestSchema: Schema<ActionPurchaseScheduledInstancesRequest> =
  s.object<ActionPurchaseScheduledInstancesRequest>(
    {
      action: s.defaulted(s.literal("PurchaseScheduledInstances"), "PurchaseScheduledInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      purchaseRequests: s.array(s.lazy(() => purchaseRequestSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        purchaseRequests: "PurchaseRequests",
      },
    },
    { additionalProperties: s.json() },
  );
