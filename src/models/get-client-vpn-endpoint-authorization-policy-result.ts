import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shadowModeSchema, type ShadowMode } from "./shadow-mode.js";
import {
  statusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApiSchema,
  type StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi,
} from "./status-amazon-elastic-compute-cloud-client-vpn-endpoint-authorization-policy-api.js";

export type GetClientVpnEndpointAuthorizationPolicyResult = {
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId?: string;
  /** The authorization policy document, written in the Cedar policy language. */
  policyDocument?: string;
  /** A brief description of the authorization policy. */
  description?: string;
  /**
   * Specifies whether the authorization policy is evaluated in shadow mode. Possible values
   * include: enabled - The authorization policy is evaluated and the results are logged, but access
   * is not enforced. disabled - The authorization policy is enforced.
   */
  shadowMode?: ShadowMode;
  /** The current state of the authorization policy. */
  status?: StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClientVpnEndpointAuthorizationPolicyResultSchema: Schema<GetClientVpnEndpointAuthorizationPolicyResult> =
  s.object<GetClientVpnEndpointAuthorizationPolicyResult>(
    {
      clientVpnEndpointId: s.optional(s.string()),
      policyDocument: s.optional(s.string()),
      description: s.optional(s.string()),
      shadowMode: s.optional(s.lazy(() => shadowModeSchema)),
      status: s.optional(
        s.lazy(() => statusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApiSchema),
      ),
      _keysMap: {
        clientVpnEndpointId: "ClientVpnEndpointId",
        policyDocument: "PolicyDocument",
        description: "Description",
        shadowMode: "ShadowMode",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
