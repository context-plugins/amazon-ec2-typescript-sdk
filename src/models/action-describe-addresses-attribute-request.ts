import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeAmazonElasticComputeCloudOperationsApiSchema,
  type AttributeAmazonElasticComputeCloudOperationsApi,
} from "./attribute-amazon-elastic-compute-cloud-operations-api.js";

export type ActionDescribeAddressesAttributeRequest = {
  /** @default "DescribeAddressesAttribute" */
  action?: "DescribeAddressesAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** [EC2-VPC] The allocation IDs. */
  allocationIds?: string[];
  /** The attribute of the IP address. */
  attribute?: AttributeAmazonElasticComputeCloudOperationsApi;
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeAddressesAttributeRequestSchema: Schema<ActionDescribeAddressesAttributeRequest> =
  s.object<ActionDescribeAddressesAttributeRequest>(
    {
      action: s.defaulted(s.literal("DescribeAddressesAttribute"), "DescribeAddressesAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      allocationIds: s.optional(s.array(s.string())),
      attribute: s.optional(s.lazy(() => attributeAmazonElasticComputeCloudOperationsApiSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        allocationIds: "AllocationIds",
        attribute: "Attribute",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
