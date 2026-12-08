import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PurchaseRequest = {
  /** The number of instances. */
  instanceCount: number;
  /** The purchase token. */
  purchaseToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseRequestSchema: Schema<PurchaseRequest> = s.object<PurchaseRequest>(
  {
    instanceCount: s.int(),
    purchaseToken: s.string(),
    _keysMap: {
      instanceCount: "InstanceCount",
      purchaseToken: "PurchaseToken",
    },
  },
  { additionalProperties: s.json() },
);
