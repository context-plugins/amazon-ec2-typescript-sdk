import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Only for snapshot copies. Indicates whether the snapshot copy was created with a standard or
 * time-based snapshot copy operation. Time-based snapshot copy operations complete within the
 * completion duration specified in the request. Standard snapshot copy operations are completed on
 * a best-effort basis. standard - The snapshot copy was created with a standard snapshot copy
 * operation. time-based - The snapshot copy was created with a time-based snapshot copy operation.
 */
export const TransferType = {
  TimeBased: "time-based",
  Standard: "standard",
} as const;
export type TransferType = (typeof TransferType)[keyof typeof TransferType] | (string & {});

export const transferTypeSchema: EnumSchema<TransferType> = s.enumOf<TransferType>(TransferType);
