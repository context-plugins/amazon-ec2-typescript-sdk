import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shadowModeVariantTsgfxxSchema, type ShadowModeVariantTsgfxx } from "./shadow-mode-variant-tsgfxx.js";

export type ActionModifyClientVpnEndpointAuthorizationPolicyRequest = {
  /** @default "ModifyClientVpnEndpointAuthorizationPolicy" */
  action?: "ModifyClientVpnEndpointAuthorizationPolicy";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId: string;
  /**
   * The authorization policy document, written in the Cedar policy language. This parameter is
   * required when you create the authorization policy for a Client VPN endpoint that does not
   * already have one.
   */
  policyDocument?: string;
  /** A brief description of the authorization policy. */
  description?: string;
  /**
   * Specifies whether the authorization policy is evaluated in shadow mode. Possible values
   * include: enabled - The authorization policy is evaluated and the results are logged, but access
   * is not enforced. disabled - The authorization policy is enforced. The default value is
   * disabled.
   */
  shadowMode?: ShadowModeVariantTsgfxx;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyClientVpnEndpointAuthorizationPolicyRequestSchema: Schema<ActionModifyClientVpnEndpointAuthorizationPolicyRequest> =
  s.object<ActionModifyClientVpnEndpointAuthorizationPolicyRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyClientVpnEndpointAuthorizationPolicy"),
        "ModifyClientVpnEndpointAuthorizationPolicy",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      policyDocument: s.optional(s.string()),
      description: s.optional(s.string()),
      shadowMode: s.optional(s.lazy(() => shadowModeVariantTsgfxxSchema)),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        policyDocument: "PolicyDocument",
        description: "Description",
        shadowMode: "ShadowMode",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
