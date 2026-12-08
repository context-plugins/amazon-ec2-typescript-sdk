import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether NitroTPM is supported. */
export const NitroTpmSupport = {
  Unsupported: "unsupported",
  Supported: "supported",
} as const;
export type NitroTpmSupport = (typeof NitroTpmSupport)[keyof typeof NitroTpmSupport] | (string & {});

export const nitroTpmSupportSchema: EnumSchema<NitroTpmSupport> = s.enumOf<NitroTpmSupport>(NitroTpmSupport);
