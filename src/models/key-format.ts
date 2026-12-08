import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the key pair. Default: pem */
export const KeyFormat = {
  Pem: "pem",
  Ppk: "ppk",
} as const;
export type KeyFormat = (typeof KeyFormat)[keyof typeof KeyFormat] | (string & {});

export const keyFormatSchema: EnumSchema<KeyFormat> = s.enumOf<KeyFormat>(KeyFormat);
