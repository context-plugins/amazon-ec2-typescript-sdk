import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeAmazonElasticComputeCloudNetworkInterfaceAttributeApiSchema,
  type AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi,
} from "./attribute-amazon-elastic-compute-cloud-network-interface-attribute-api.js";

export type DescribeNetworkInterfaceAttributeRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /** The attribute of the network interface. This parameter is required. */
  attribute?: AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkInterfaceAttributeRequestSchema: Schema<DescribeNetworkInterfaceAttributeRequest> =
  s.object<DescribeNetworkInterfaceAttributeRequest>(
    {
      dryRun: s.optional(s.boolean()),
      networkInterfaceId: s.string(),
      attribute: s.optional(
        s.lazy(() => attributeAmazonElasticComputeCloudNetworkInterfaceAttributeApiSchema),
      ),
      _keysMap: {
        dryRun: "DryRun",
        networkInterfaceId: "NetworkInterfaceId",
        attribute: "Attribute",
      },
    },
    { additionalProperties: s.json() },
  );
