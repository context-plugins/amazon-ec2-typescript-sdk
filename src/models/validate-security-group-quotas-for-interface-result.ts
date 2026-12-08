import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidateSecurityGroupQuotasForInterfaceResult = {
  /**
   * Specifies whether the specified security groups can be associated with a single network
   * interface without exceeding the quotas. If associating the security groups would exceed a
   * quota, the operation returns an error.
   */
  valid?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateSecurityGroupQuotasForInterfaceResultSchema: Schema<ValidateSecurityGroupQuotasForInterfaceResult> =
  s.object<ValidateSecurityGroupQuotasForInterfaceResult>(
    {
      valid: s.optional(s.boolean()),
      _keysMap: {
        valid: "Valid",
      },
    },
    { additionalProperties: s.json() },
  );
