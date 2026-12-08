import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceUsage = {
  /** The ID of the Amazon Web Services account that is making use of the Capacity Reservation. */
  accountId?: string;
  /**
   * The number of instances the Amazon Web Services account currently has in the Capacity
   * Reservation.
   */
  usedInstanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceUsageSchema: Schema<InstanceUsage> = s.object<InstanceUsage>(
  {
    accountId: s.optional(s.string()),
    usedInstanceCount: s.optional(s.int()),
    _keysMap: {
      accountId: "AccountId",
      usedInstanceCount: "UsedInstanceCount",
    },
  },
  { additionalProperties: s.json() },
);
