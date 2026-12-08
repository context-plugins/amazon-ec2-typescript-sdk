import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeAmazonElasticComputeCloudNetworkInterfaceAttributeApiSchema,
  type AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi,
} from "./attribute-amazon-elastic-compute-cloud-network-interface-attribute-api.js";

export type ActionDescribeNetworkInterfaceAttributeRequest = {
  /** @default "DescribeNetworkInterfaceAttribute" */
  action?: "DescribeNetworkInterfaceAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDescribeNetworkInterfaceAttributeRequestSchema: Schema<ActionDescribeNetworkInterfaceAttributeRequest> =
  s.object<ActionDescribeNetworkInterfaceAttributeRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeNetworkInterfaceAttribute"),
        "DescribeNetworkInterfaceAttribute",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      networkInterfaceId: s.string(),
      attribute: s.optional(
        s.lazy(() => attributeAmazonElasticComputeCloudNetworkInterfaceAttributeApiSchema),
      ),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        networkInterfaceId: "NetworkInterfaceId",
        attribute: "Attribute",
      },
    },
    { additionalProperties: s.json() },
  );
