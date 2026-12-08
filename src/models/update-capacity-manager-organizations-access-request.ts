import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCapacityManagerOrganizationsAccessRequest = {
  /**
   * Specifies whether to enable or disable cross-account access for Amazon Web Services
   * Organizations. When enabled, Capacity Manager aggregates data from all accounts in your
   * organization.
   */
  organizationsAccess: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCapacityManagerOrganizationsAccessRequestSchema: Schema<UpdateCapacityManagerOrganizationsAccessRequest> =
  s.object<UpdateCapacityManagerOrganizationsAccessRequest>(
    {
      organizationsAccess: s.boolean(),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        organizationsAccess: "OrganizationsAccess",
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
