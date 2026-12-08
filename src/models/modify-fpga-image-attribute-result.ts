import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fpgaImageAttributeSchema, type FpgaImageAttribute } from "./fpga-image-attribute.js";

export type ModifyFpgaImageAttributeResult = {
  fpgaImageAttribute?: FpgaImageAttribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyFpgaImageAttributeResultSchema: Schema<ModifyFpgaImageAttributeResult> =
  s.object<ModifyFpgaImageAttributeResult>(
    {
      fpgaImageAttribute: s.optional(s.lazy(() => fpgaImageAttributeSchema)),
      _keysMap: {
        fpgaImageAttribute: "FpgaImageAttribute",
      },
    },
    { additionalProperties: s.json() },
  );
