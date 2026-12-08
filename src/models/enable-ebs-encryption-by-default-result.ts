import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableEbsEncryptionByDefaultResult = {
  /** The updated status of encryption by default. */
  ebsEncryptionByDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableEbsEncryptionByDefaultResultSchema: Schema<EnableEbsEncryptionByDefaultResult> =
  s.object<EnableEbsEncryptionByDefaultResult>(
    {
      ebsEncryptionByDefault: s.optional(s.boolean()),
      _keysMap: {
        ebsEncryptionByDefault: "EbsEncryptionByDefault",
      },
    },
    { additionalProperties: s.json() },
  );
