import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageUsageResourceTypeOptionRequest = {
  /**
   * The name of the option. Valid value: version-depth - The number of launch template versions to
   * check.
   */
  optionName?: string;
  /** A value for the specified option. Valid values: Integers between 1 and 10000 Default: 20 */
  optionValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageUsageResourceTypeOptionRequestSchema: Schema<ImageUsageResourceTypeOptionRequest> =
  s.object<ImageUsageResourceTypeOptionRequest>(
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
