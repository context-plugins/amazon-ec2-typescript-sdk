import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableIpamOrganizationAdminAccountResult = {
  /** The result of disabling the IPAM account. */
  success?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableIpamOrganizationAdminAccountResultSchema: Schema<DisableIpamOrganizationAdminAccountResult> =
  s.object<DisableIpamOrganizationAdminAccountResult>(
    {
      success: s.optional(s.boolean()),
      _keysMap: {
        success: "Success",
      },
    },
    { additionalProperties: s.json() },
  );
