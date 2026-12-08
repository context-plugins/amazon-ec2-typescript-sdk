import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnclaveOptionsRequest = {
  /** To enable the instance for Amazon Web Services Nitro Enclaves, set this parameter to true. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enclaveOptionsRequestSchema: Schema<EnclaveOptionsRequest> = s.object<EnclaveOptionsRequest>(
  {
    enabled: s.optional(s.boolean()),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
