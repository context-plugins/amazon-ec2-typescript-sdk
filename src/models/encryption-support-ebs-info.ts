import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Amazon EBS encryption is supported. */
export const EncryptionSupportEbsInfo = {
  Unsupported: "unsupported",
  Supported: "supported",
} as const;
export type EncryptionSupportEbsInfo =
  | (typeof EncryptionSupportEbsInfo)[keyof typeof EncryptionSupportEbsInfo]
  | (string & {});

export const encryptionSupportEbsInfoSchema: EnumSchema<EncryptionSupportEbsInfo> =
  s.enumOf<EncryptionSupportEbsInfo>(EncryptionSupportEbsInfo);
