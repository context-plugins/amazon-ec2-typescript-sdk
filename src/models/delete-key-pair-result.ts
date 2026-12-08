import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteKeyPairResult = {
  /** Is true if the request succeeds, and an error otherwise. */
  return?: boolean;
  /** The ID of the key pair. */
  keyPairId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteKeyPairResultSchema: Schema<DeleteKeyPairResult> = s.object<DeleteKeyPairResult>(
  {
    return: s.optional(s.boolean()),
    keyPairId: s.optional(s.string()),
    _keysMap: {
      return: "Return",
      keyPairId: "KeyPairId",
    },
  },
  { additionalProperties: s.json() },
);
