import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Base System was enabled or disabled by the task. */
export const BaseSystem = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type BaseSystem = (typeof BaseSystem)[keyof typeof BaseSystem] | (string & {});

export const baseSystemSchema: EnumSchema<BaseSystem> = s.enumOf<BaseSystem>(BaseSystem);
