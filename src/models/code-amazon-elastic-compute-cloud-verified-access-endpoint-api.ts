import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status code of the Verified Access endpoint. */
export const CodeAmazonElasticComputeCloudVerifiedAccessEndpointApi = {
  Pending: "pending",
  Active: "active",
  Updating: "updating",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type CodeAmazonElasticComputeCloudVerifiedAccessEndpointApi =
  | (typeof CodeAmazonElasticComputeCloudVerifiedAccessEndpointApi)[keyof typeof CodeAmazonElasticComputeCloudVerifiedAccessEndpointApi]
  | (string & {});

export const codeAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema: EnumSchema<CodeAmazonElasticComputeCloudVerifiedAccessEndpointApi> =
  s.enumOf<CodeAmazonElasticComputeCloudVerifiedAccessEndpointApi>(
    CodeAmazonElasticComputeCloudVerifiedAccessEndpointApi,
  );
