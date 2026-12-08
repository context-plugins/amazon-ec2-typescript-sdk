import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internetGatewayExclusionModeSchema,
  type InternetGatewayExclusionMode,
} from "./internet-gateway-exclusion-mode.js";
import {
  stateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApiSchema,
  type StateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApi,
} from "./state-amazon-elastic-compute-cloud-vpc-block-public-access-exclusion-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type VpcBlockPublicAccessExclusion = {
  /** The ID of the exclusion. */
  exclusionId?: string;
  /**
   * The exclusion mode for internet gateway traffic. allow-bidirectional: Allow all internet
   * traffic to and from the excluded VPCs and subnets. allow-egress: Allow outbound internet
   * traffic from the excluded VPCs and subnets. Block inbound internet traffic to the excluded VPCs
   * and subnets. Only applies when VPC Block Public Access is set to Bidirectional.
   */
  internetGatewayExclusionMode?: InternetGatewayExclusionMode;
  /** The ARN of the exclusion. */
  resourceArn?: string;
  /** The state of the exclusion. */
  state?: StateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApi;
  /** The reason for the current exclusion state. */
  reason?: string;
  /** When the exclusion was created. */
  creationTimestamp?: Date;
  /** When the exclusion was last updated. */
  lastUpdateTimestamp?: Date;
  /** When the exclusion was deleted. */
  deletionTimestamp?: Date;
  /**
   * tag - The key/value combination of a tag assigned to the resource. Use the tag key in the
   * filter name and the tag value as the filter value. For example, to find all resources that have
   * a tag with the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA
   * for the filter value.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcBlockPublicAccessExclusionSchema: Schema<VpcBlockPublicAccessExclusion> =
  s.object<VpcBlockPublicAccessExclusion>(
    {
      exclusionId: s.optional(s.string()),
      internetGatewayExclusionMode: s.optional(s.lazy(() => internetGatewayExclusionModeSchema)),
      resourceArn: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudVpcBlockPublicAccessExclusionApiSchema)),
      reason: s.optional(s.string()),
      creationTimestamp: s.optional(s.dateTime()),
      lastUpdateTimestamp: s.optional(s.dateTime()),
      deletionTimestamp: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        exclusionId: "ExclusionId",
        internetGatewayExclusionMode: "InternetGatewayExclusionMode",
        resourceArn: "ResourceArn",
        state: "State",
        reason: "Reason",
        creationTimestamp: "CreationTimestamp",
        lastUpdateTimestamp: "LastUpdateTimestamp",
        deletionTimestamp: "DeletionTimestamp",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
