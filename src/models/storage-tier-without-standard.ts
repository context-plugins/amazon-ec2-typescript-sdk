import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the storage tier. You must specify archive. */
export const StorageTierWithoutStandard = {
  Archive: "archive",
} as const;
export type StorageTierWithoutStandard =
  | (typeof StorageTierWithoutStandard)[keyof typeof StorageTierWithoutStandard]
  | (string & {});

export const storageTierWithoutStandardSchema: EnumSchema<StorageTierWithoutStandard> =
  s.enumOf<StorageTierWithoutStandard>(StorageTierWithoutStandard);
