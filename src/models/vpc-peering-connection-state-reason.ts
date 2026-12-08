import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudVpcPeeringConnectionApiSchema,
  type CodeAmazonElasticComputeCloudVpcPeeringConnectionApi,
} from "./code-amazon-elastic-compute-cloud-vpc-peering-connection-api.js";

export type VpcPeeringConnectionStateReason = {
  /** The status of the VPC peering connection. */
  code?: CodeAmazonElasticComputeCloudVpcPeeringConnectionApi;
  /** A message that provides more information about the status, if applicable. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPeeringConnectionStateReasonSchema: Schema<VpcPeeringConnectionStateReason> =
  s.object<VpcPeeringConnectionStateReason>(
    {
      code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudVpcPeeringConnectionApiSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
