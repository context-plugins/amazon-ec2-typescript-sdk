import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamResourceDiscoveryAssociationAmazonElasticComputeCloudOperationsApiSchema,
  type IpamResourceDiscoveryAssociationAmazonElasticComputeCloudOperationsApi,
} from "./ipam-resource-discovery-association-amazon-elastic-compute-cloud-operations-api.js";

export type DescribeIpamResourceDiscoveryAssociationsResult = {
  /** The resource discovery associations. */
  ipamResourceDiscoveryAssociations?: IpamResourceDiscoveryAssociationAmazonElasticComputeCloudOperationsApi[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamResourceDiscoveryAssociationsResultSchema: Schema<DescribeIpamResourceDiscoveryAssociationsResult> =
  s.object<DescribeIpamResourceDiscoveryAssociationsResult>(
    {
      ipamResourceDiscoveryAssociations: s.optional(
        s.array(s.lazy(() => ipamResourceDiscoveryAssociationAmazonElasticComputeCloudOperationsApiSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamResourceDiscoveryAssociations: "IpamResourceDiscoveryAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
