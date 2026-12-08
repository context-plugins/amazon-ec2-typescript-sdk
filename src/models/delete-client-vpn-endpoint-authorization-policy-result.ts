import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApiSchema,
  type StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi,
} from "./status-amazon-elastic-compute-cloud-client-vpn-endpoint-authorization-policy-api.js";

export type DeleteClientVpnEndpointAuthorizationPolicyResult = {
  /** The current state of the authorization policy. */
  status?: StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteClientVpnEndpointAuthorizationPolicyResultSchema: Schema<DeleteClientVpnEndpointAuthorizationPolicyResult> =
  s.object<DeleteClientVpnEndpointAuthorizationPolicyResult>(
    {
      status: s.optional(
        s.lazy(() => statusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApiSchema),
      ),
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
