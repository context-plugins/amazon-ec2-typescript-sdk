import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether NVRAM Protections was enabled or disabled by the task. */
export const NvramProtections = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type NvramProtections = (typeof NvramProtections)[keyof typeof NvramProtections] | (string & {});

export const nvramProtectionsSchema: EnumSchema<NvramProtections> =
  s.enumOf<NvramProtections>(NvramProtections);
