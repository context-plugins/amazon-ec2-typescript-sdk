import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedQueuedPurchaseDeletionSchema,
  type FailedQueuedPurchaseDeletion,
} from "./failed-queued-purchase-deletion.js";
import {
  successfulQueuedPurchaseDeletionSchema,
  type SuccessfulQueuedPurchaseDeletion,
} from "./successful-queued-purchase-deletion.js";

export type DeleteQueuedReservedInstancesResult = {
  /** Information about the queued purchases that were successfully deleted. */
  successfulQueuedPurchaseDeletions?: SuccessfulQueuedPurchaseDeletion[];
  /** Information about the queued purchases that could not be deleted. */
  failedQueuedPurchaseDeletions?: FailedQueuedPurchaseDeletion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteQueuedReservedInstancesResultSchema: Schema<DeleteQueuedReservedInstancesResult> =
  s.object<DeleteQueuedReservedInstancesResult>(
    {
      successfulQueuedPurchaseDeletions: s.optional(
        s.array(s.lazy(() => successfulQueuedPurchaseDeletionSchema)),
      ),
      failedQueuedPurchaseDeletions: s.optional(s.array(s.lazy(() => failedQueuedPurchaseDeletionSchema))),
      _keysMap: {
        successfulQueuedPurchaseDeletions: "SuccessfulQueuedPurchaseDeletions",
        failedQueuedPurchaseDeletions: "FailedQueuedPurchaseDeletions",
      },
    },
    { additionalProperties: s.json() },
  );
