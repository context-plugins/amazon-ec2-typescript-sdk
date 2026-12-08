import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableIpamOrganizationAdminAccountRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The Organizations member account ID that you want to disable as IPAM account. */
  delegatedAdminAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableIpamOrganizationAdminAccountRequestSchema: Schema<DisableIpamOrganizationAdminAccountRequest> =
  s.object<DisableIpamOrganizationAdminAccountRequest>(
    {
      dryRun: s.optional(s.boolean()),
      delegatedAdminAccountId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        delegatedAdminAccountId: "DelegatedAdminAccountId",
      },
    },
    { additionalProperties: s.json() },
  );
