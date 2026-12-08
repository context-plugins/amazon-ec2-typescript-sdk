import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The schedule for adding new partitions to the table. */
export const PartitionLoadFrequency = {
  None: "none",
  Daily: "daily",
  Weekly: "weekly",
  Monthly: "monthly",
} as const;
export type PartitionLoadFrequency =
  | (typeof PartitionLoadFrequency)[keyof typeof PartitionLoadFrequency]
  | (string & {});

export const partitionLoadFrequencySchema: EnumSchema<PartitionLoadFrequency> =
  s.enumOf<PartitionLoadFrequency>(PartitionLoadFrequency);
