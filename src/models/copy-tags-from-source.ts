import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Copies the tags from the specified volume to corresponding snapshot. */
export const CopyTagsFromSource = {
  Volume: "volume",
} as const;
export type CopyTagsFromSource = (typeof CopyTagsFromSource)[keyof typeof CopyTagsFromSource] | (string & {});

export const copyTagsFromSourceSchema: EnumSchema<CopyTagsFromSource> =
  s.enumOf<CopyTagsFromSource>(CopyTagsFromSource);
