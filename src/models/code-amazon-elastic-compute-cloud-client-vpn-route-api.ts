import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Client VPN endpoint route. */
export const CodeAmazonElasticComputeCloudClientVpnRouteApi = {
  Creating: "creating",
  Active: "active",
  Failed: "failed",
  Deleting: "deleting",
} as const;
export type CodeAmazonElasticComputeCloudClientVpnRouteApi =
  | (typeof CodeAmazonElasticComputeCloudClientVpnRouteApi)[keyof typeof CodeAmazonElasticComputeCloudClientVpnRouteApi]
  | (string & {});

export const codeAmazonElasticComputeCloudClientVpnRouteApiSchema: EnumSchema<CodeAmazonElasticComputeCloudClientVpnRouteApi> =
  s.enumOf<CodeAmazonElasticComputeCloudClientVpnRouteApi>(CodeAmazonElasticComputeCloudClientVpnRouteApi);
