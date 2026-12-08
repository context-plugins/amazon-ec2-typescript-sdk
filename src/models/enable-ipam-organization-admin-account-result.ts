import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableIpamOrganizationAdminAccountResult = {
  /** The result of enabling the IPAM account. */
  success?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableIpamOrganizationAdminAccountResultSchema: Schema<EnableIpamOrganizationAdminAccountResult> =
  s.object<EnableIpamOrganizationAdminAccountResult>(
    {
      success: s.optional(s.boolean()),
      _keysMap: {
        success: "Success",
      },
    },
    { additionalProperties: s.json() },
  );
