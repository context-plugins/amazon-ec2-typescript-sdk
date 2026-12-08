import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conversionTaskSchema, type ConversionTask } from "./conversion-task.js";

export type ImportVolumeResult = {
  conversionTask?: ConversionTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importVolumeResultSchema: Schema<ImportVolumeResult> = s.object<ImportVolumeResult>(
  {
    conversionTask: s.optional(s.lazy(() => conversionTaskSchema)),
    _keysMap: {
      conversionTask: "ConversionTask",
    },
  },
  { additionalProperties: s.json() },
);
