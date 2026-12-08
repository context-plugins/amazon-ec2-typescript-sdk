import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyPairInfoSchema, type KeyPairInfo } from "./key-pair-info.js";

export type DescribeKeyPairsResult = {
  /** Information about the key pairs. */
  keyPairs?: KeyPairInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeKeyPairsResultSchema: Schema<DescribeKeyPairsResult> = s.object<DescribeKeyPairsResult>(
  {
    keyPairs: s.optional(s.array(s.lazy(() => keyPairInfoSchema))),
    _keysMap: {
      keyPairs: "KeyPairs",
    },
  },
  { additionalProperties: s.json() },
);
