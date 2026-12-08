import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuccessfulQueuedPurchaseDeletion = {
  /** The ID of the Reserved Instance. */
  reservedInstancesId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulQueuedPurchaseDeletionSchema: Schema<SuccessfulQueuedPurchaseDeletion> =
  s.object<SuccessfulQueuedPurchaseDeletion>(
    {
      reservedInstancesId: s.optional(s.string()),
      _keysMap: {
        reservedInstancesId: "ReservedInstancesId",
      },
    },
    { additionalProperties: s.json() },
  );
