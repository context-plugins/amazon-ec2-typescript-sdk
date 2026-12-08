import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the authorization policy. */
export const StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi = {
  Creating: "creating",
  Updating: "updating",
  Active: "active",
  Failed: "failed",
  Deleting: "deleting",
} as const;
export type StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi =
  | (typeof StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi)[keyof typeof StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi]
  | (string & {});

export const statusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApiSchema: EnumSchema<StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi> =
  s.enumOf<StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi>(
    StatusAmazonElasticComputeCloudClientVpnEndpointAuthorizationPolicyApi,
  );
