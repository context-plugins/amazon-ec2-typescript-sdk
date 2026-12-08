import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frequencySchema, type Frequency } from "./frequency.js";

export type RecurringCharge = {
  /** The amount of the recurring charge. */
  amount?: number;
  /** The frequency of the recurring charge. */
  frequency?: Frequency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recurringChargeSchema: Schema<RecurringCharge> = s.object<RecurringCharge>(
  {
    amount: s.optional(s.float64()),
    frequency: s.optional(s.lazy(() => frequencySchema)),
    _keysMap: {
      amount: "Amount",
      frequency: "Frequency",
    },
  },
  { additionalProperties: s.json() },
);
