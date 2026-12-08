import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The storage tier in which the snapshot is stored. standard indicates that the snapshot is stored
 * in the standard snapshot storage tier and that it is ready for use. archive indicates that the
 * snapshot is currently archived and that it must be restored before it can be used.
 */
export const StorageTier = {
  Archive: "archive",
  Standard: "standard",
} as const;
export type StorageTier = (typeof StorageTier)[keyof typeof StorageTier] | (string & {});

export const storageTierSchema: EnumSchema<StorageTier> = s.enumOf<StorageTier>(StorageTier);
