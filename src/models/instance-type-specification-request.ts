import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceTypeSpecificationRequest = {
  /**
   * The instance types that the AMI supports. You can specify instance type names or use wildcard
   * patterns (for example, t3.*). Constraints: Maximum 100 entries. Each entry must be 1-24
   * characters and match the pattern ^[A-Za-z0-9_.*-]+$. Consecutive wildcard characters (**) are
   * not allowed. Entries must be unique within each list and across both lists; duplicate entries
   * cause the request to fail.
   */
  supportedInstanceTypes?: string[];
  /**
   * The instance types that the AMI does not support. You can specify instance type names or use
   * wildcard patterns (for example, t3.*). Constraints: Maximum 100 entries. Each entry must be
   * 1-24 characters and match the pattern ^[A-Za-z0-9_.*-]+$. Consecutive wildcard characters (**)
   * are not allowed. Entries must be unique within each list and across both lists; duplicate
   * entries cause the request to fail.
   */
  unsupportedInstanceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeSpecificationRequestSchema: Schema<InstanceTypeSpecificationRequest> =
  s.object<InstanceTypeSpecificationRequest>(
    {
      supportedInstanceTypes: s.optional(s.array(s.string())),
      unsupportedInstanceTypes: s.optional(s.array(s.string())),
      _keysMap: {
        supportedInstanceTypes: "SupportedInstanceTypes",
        unsupportedInstanceTypes: "UnsupportedInstanceTypes",
      },
    },
    { additionalProperties: s.json() },
  );
