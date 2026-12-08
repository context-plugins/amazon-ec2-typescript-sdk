import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";

export type DescribeVpcAttributeResult = {
  enableDnsHostnames?: AttributeBooleanValue;
  enableDnsSupport?: AttributeBooleanValue;
  enableNetworkAddressUsageMetrics?: AttributeBooleanValue;
  /** The ID of the VPC. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcAttributeResultSchema: Schema<DescribeVpcAttributeResult> =
  s.object<DescribeVpcAttributeResult>(
    {
      enableDnsHostnames: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      enableDnsSupport: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      enableNetworkAddressUsageMetrics: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      vpcId: s.optional(s.string()),
      _keysMap: {
        enableDnsHostnames: "EnableDnsHostnames",
        enableDnsSupport: "EnableDnsSupport",
        enableNetworkAddressUsageMetrics: "EnableNetworkAddressUsageMetrics",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
