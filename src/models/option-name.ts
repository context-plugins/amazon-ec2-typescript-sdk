import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the option. For ec2:Instance: Specify state-name - The current state of the EC2
 * instance. For ec2:LaunchTemplate: Specify version-depth - The number of launch template versions
 * to check, starting from the most recent version.
 */
export const OptionName = {
  StateName: "state-name",
  VersionDepth: "version-depth",
} as const;
export type OptionName = (typeof OptionName)[keyof typeof OptionName] | (string & {});

export const optionNameSchema: EnumSchema<OptionName> = s.enumOf<OptionName>(OptionName);
