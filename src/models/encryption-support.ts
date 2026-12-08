import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether data is encrypted at rest. */
export const EncryptionSupport = {
  Unsupported: "unsupported",
  Required: "required",
} as const;
export type EncryptionSupport = (typeof EncryptionSupport)[keyof typeof EncryptionSupport] | (string & {});

export const encryptionSupportSchema: EnumSchema<EncryptionSupport> =
  s.enumOf<EncryptionSupport>(EncryptionSupport);
