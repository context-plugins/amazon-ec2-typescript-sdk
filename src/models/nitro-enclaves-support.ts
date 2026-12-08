import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Nitro Enclaves is supported. */
export const NitroEnclavesSupport = {
  Unsupported: "unsupported",
  Supported: "supported",
} as const;
export type NitroEnclavesSupport =
  | (typeof NitroEnclavesSupport)[keyof typeof NitroEnclavesSupport]
  | (string & {});

export const nitroEnclavesSupportSchema: EnumSchema<NitroEnclavesSupport> =
  s.enumOf<NitroEnclavesSupport>(NitroEnclavesSupport);
