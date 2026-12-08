import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeAmazonElasticComputeCloudInstanceAttributeApiSchema,
  type AttributeAmazonElasticComputeCloudInstanceAttributeApi,
} from "./attribute-amazon-elastic-compute-cloud-instance-attribute-api.js";

export type ActionDescribeInstanceAttributeRequest = {
  /** @default "DescribeInstanceAttribute" */
  action?: "DescribeInstanceAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the instance. */
  instanceId: string;
  /** The instance attribute. Note that the enaSupport attribute is not supported. */
  attribute: AttributeAmazonElasticComputeCloudInstanceAttributeApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeInstanceAttributeRequestSchema: Schema<ActionDescribeInstanceAttributeRequest> =
  s.object<ActionDescribeInstanceAttributeRequest>(
    {
      action: s.defaulted(s.literal("DescribeInstanceAttribute"), "DescribeInstanceAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      attribute: attributeAmazonElasticComputeCloudInstanceAttributeApiSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceId: "InstanceId",
        attribute: "Attribute",
      },
    },
    { additionalProperties: s.json() },
  );
