import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageUsageResourceTypeOption = {
  /** The name of the option. */
  optionName?: string;
  /** The number of launch template versions to check. */
  optionValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageUsageResourceTypeOptionSchema: Schema<ImageUsageResourceTypeOption> =
  s.object<ImageUsageResourceTypeOption>(
    {
      optionName: s.optional(s.string()),
      optionValues: s.optional(s.array(s.string())),
      _keysMap: {
        optionName: "OptionName",
        optionValues: "OptionValues",
      },
    },
    { additionalProperties: s.json() },
  );
