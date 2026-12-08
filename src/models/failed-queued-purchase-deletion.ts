import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deleteQueuedReservedInstancesErrorSchema,
  type DeleteQueuedReservedInstancesError,
} from "./delete-queued-reserved-instances-error.js";

export type FailedQueuedPurchaseDeletion = {
  error?: DeleteQueuedReservedInstancesError;
  /** The ID of the Reserved Instance. */
  reservedInstancesId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedQueuedPurchaseDeletionSchema: Schema<FailedQueuedPurchaseDeletion> =
  s.object<FailedQueuedPurchaseDeletion>(
    {
      error: s.optional(s.lazy(() => deleteQueuedReservedInstancesErrorSchema)),
      reservedInstancesId: s.optional(s.string()),
      _keysMap: {
        error: "Error",
        reservedInstancesId: "ReservedInstancesId",
      },
    },
    { additionalProperties: s.json() },
  );
