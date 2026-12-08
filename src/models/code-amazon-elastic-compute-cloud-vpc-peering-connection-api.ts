import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the VPC peering connection. */
export const CodeAmazonElasticComputeCloudVpcPeeringConnectionApi = {
  InitiatingRequest: "initiating-request",
  PendingAcceptance: "pending-acceptance",
  Active: "active",
  Deleted: "deleted",
  Rejected: "rejected",
  Failed: "failed",
  Expired: "expired",
  Provisioning: "provisioning",
  Deleting: "deleting",
} as const;
export type CodeAmazonElasticComputeCloudVpcPeeringConnectionApi =
  | (typeof CodeAmazonElasticComputeCloudVpcPeeringConnectionApi)[keyof typeof CodeAmazonElasticComputeCloudVpcPeeringConnectionApi]
  | (string & {});

export const codeAmazonElasticComputeCloudVpcPeeringConnectionApiSchema: EnumSchema<CodeAmazonElasticComputeCloudVpcPeeringConnectionApi> =
  s.enumOf<CodeAmazonElasticComputeCloudVpcPeeringConnectionApi>(
    CodeAmazonElasticComputeCloudVpcPeeringConnectionApi,
  );
