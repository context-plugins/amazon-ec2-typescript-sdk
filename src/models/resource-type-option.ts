import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionNameSchema, type OptionName } from "./option-name.js";

export type ResourceTypeOption = {
  /**
   * The name of the option. For ec2:Instance: Specify state-name - The current state of the EC2
   * instance. For ec2:LaunchTemplate: Specify version-depth - The number of launch template
   * versions to check, starting from the most recent version.
   */
  optionName?: OptionName;
  /**
   * A value for the specified option. For state-name: Valid values: pending | running |
   * shutting-down | terminated | stopping | stopped Default: All states For version-depth: Valid
   * values: Integers between 1 and 10000 Default: 10
   */
  optionValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTypeOptionSchema: Schema<ResourceTypeOption> = s.object<ResourceTypeOption>(
  {
    optionName: s.optional(s.lazy(() => optionNameSchema)),
    optionValues: s.optional(s.array(s.string())),
    _keysMap: {
      optionName: "OptionName",
      optionValues: "OptionValues",
    },
  },
  { additionalProperties: s.json() },
);
