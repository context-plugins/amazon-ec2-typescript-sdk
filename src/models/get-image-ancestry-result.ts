import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageAncestryEntrySchema, type ImageAncestryEntry } from "./image-ancestry-entry.js";

export type GetImageAncestryResult = {
  /** A list of entries in the AMI ancestry chain, from the specified AMI to the root AMI. */
  imageAncestryEntries?: ImageAncestryEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImageAncestryResultSchema: Schema<GetImageAncestryResult> = s.object<GetImageAncestryResult>(
  {
    imageAncestryEntries: s.optional(s.array(s.lazy(() => imageAncestryEntrySchema))),
    _keysMap: {
      imageAncestryEntries: "ImageAncestryEntries",
    },
  },
  { additionalProperties: s.json() },
);
