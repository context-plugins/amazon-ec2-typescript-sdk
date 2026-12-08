import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The chronological order to return results in. Valid values: forward | reverse. */
export const ChronologicalOrder = {
  Forward: "forward",
  Reverse: "reverse",
} as const;
export type ChronologicalOrder = (typeof ChronologicalOrder)[keyof typeof ChronologicalOrder] | (string & {});

export const chronologicalOrderSchema: EnumSchema<ChronologicalOrder> =
  s.enumOf<ChronologicalOrder>(ChronologicalOrder);
