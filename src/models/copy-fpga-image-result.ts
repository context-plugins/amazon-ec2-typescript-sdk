import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CopyFpgaImageResult = {
  /** The ID of the new AFI. */
  fpgaImageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyFpgaImageResultSchema: Schema<CopyFpgaImageResult> = s.object<CopyFpgaImageResult>(
  {
    fpgaImageId: s.optional(s.string()),
    _keysMap: {
      fpgaImageId: "FpgaImageId",
    },
  },
  { additionalProperties: s.json() },
);
