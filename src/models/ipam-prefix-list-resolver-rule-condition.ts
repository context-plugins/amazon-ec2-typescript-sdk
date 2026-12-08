import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamResourceTagSchema, type IpamResourceTag } from "./ipam-resource-tag.js";
import {
  operationAmazonElasticComputeCloudOperationsApiSchema,
  type OperationAmazonElasticComputeCloudOperationsApi,
} from "./operation-amazon-elastic-compute-cloud-operations-api.js";

export type IpamPrefixListResolverRuleCondition = {
  /**
   * The operation to perform when evaluating this condition. Valid values include equals,
   * not-equals, contains, and not-contains.
   */
  operation?: OperationAmazonElasticComputeCloudOperationsApi;
  /**
   * The ID of the IPAM pool to match against. This condition selects CIDRs that belong to the
   * specified IPAM pool.
   */
  ipamPoolId?: string;
  /**
   * The ID of the Amazon Web Services resource to match against. This condition selects CIDRs
   * associated with the specified resource.
   */
  resourceId?: string;
  /**
   * The Amazon Web Services account ID that owns the resources to match against. This condition
   * selects CIDRs from resources owned by the specified account.
   */
  resourceOwner?: string;
  /**
   * The Amazon Web Services Region where the resources are located. This condition selects CIDRs
   * from resources in the specified Region.
   */
  resourceRegion?: string;
  resourceTag?: IpamResourceTag;
  /**
   * A CIDR block to match against. This condition selects CIDRs that fall within or match the
   * specified CIDR range.
   */
  cidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPrefixListResolverRuleConditionSchema: Schema<IpamPrefixListResolverRuleCondition> =
  s.object<IpamPrefixListResolverRuleCondition>(
    {
      operation: s.optional(s.lazy(() => operationAmazonElasticComputeCloudOperationsApiSchema)),
      ipamPoolId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceOwner: s.optional(s.string()),
      resourceRegion: s.optional(s.string()),
      resourceTag: s.optional(s.lazy(() => ipamResourceTagSchema)),
      cidr: s.optional(s.string()),
      _keysMap: {
        operation: "Operation",
        ipamPoolId: "IpamPoolId",
        resourceId: "ResourceId",
        resourceOwner: "ResourceOwner",
        resourceRegion: "ResourceRegion",
        resourceTag: "ResourceTag",
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
