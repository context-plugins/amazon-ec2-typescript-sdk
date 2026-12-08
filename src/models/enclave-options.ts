import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnclaveOptions = {
  /**
   * If this parameter is set to true, the instance is enabled for Amazon Web Services Nitro
   * Enclaves; otherwise, it is not enabled for Amazon Web Services Nitro Enclaves.
   */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enclaveOptionsSchema: Schema<EnclaveOptions> = s.object<EnclaveOptions>(
  {
    enabled: s.optional(s.boolean()),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
