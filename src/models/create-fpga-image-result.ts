import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFpgaImageResult = {
  /** The FPGA image identifier (AFI ID). */
  fpgaImageId?: string;
  /** The global FPGA image identifier (AGFI ID). */
  fpgaImageGlobalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFpgaImageResultSchema: Schema<CreateFpgaImageResult> = s.object<CreateFpgaImageResult>(
  {
    fpgaImageId: s.optional(s.string()),
    fpgaImageGlobalId: s.optional(s.string()),
    _keysMap: {
      fpgaImageId: "FpgaImageId",
      fpgaImageGlobalId: "FpgaImageGlobalId",
    },
  },
  { additionalProperties: s.json() },
);
