import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledInstanceSchema, type ScheduledInstance } from "./scheduled-instance.js";

export type PurchaseScheduledInstancesResult = {
  /** Information about the Scheduled Instances. */
  scheduledInstanceSet?: ScheduledInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseScheduledInstancesResultSchema: Schema<PurchaseScheduledInstancesResult> =
  s.object<PurchaseScheduledInstancesResult>(
    {
      scheduledInstanceSet: s.optional(s.array(s.lazy(() => scheduledInstanceSchema))),
      _keysMap: {
        scheduledInstanceSet: "ScheduledInstanceSet",
      },
    },
    { additionalProperties: s.json() },
  );
