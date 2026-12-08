import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyVpcEndpointServicePermissionsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the service. */
  serviceId: string;
  /**
   * The Amazon Resource Names (ARN) of the principals. Permissions are granted to the principals in
   * this list. To grant permissions to all principals, specify an asterisk (*).
   */
  addAllowedPrincipals?: string[];
  /**
   * The Amazon Resource Names (ARN) of the principals. Permissions are revoked for principals in
   * this list.
   */
  removeAllowedPrincipals?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcEndpointServicePermissionsRequestSchema: Schema<ModifyVpcEndpointServicePermissionsRequest> =
  s.object<ModifyVpcEndpointServicePermissionsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      serviceId: s.string(),
      addAllowedPrincipals: s.optional(s.array(s.string())),
      removeAllowedPrincipals: s.optional(s.array(s.string())),
      _keysMap: {
        dryRun: "DryRun",
        serviceId: "ServiceId",
        addAllowedPrincipals: "AddAllowedPrincipals",
        removeAllowedPrincipals: "RemoveAllowedPrincipals",
      },
    },
    { additionalProperties: s.json() },
  );
