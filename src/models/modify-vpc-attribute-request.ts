import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";

export type ModifyVpcAttributeRequest = {
  enableDnsHostnames?: AttributeBooleanValue;
  enableDnsSupport?: AttributeBooleanValue;
  /** The ID of the VPC. */
  vpcId: string;
  enableNetworkAddressUsageMetrics?: AttributeBooleanValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcAttributeRequestSchema: Schema<ModifyVpcAttributeRequest> =
  s.object<ModifyVpcAttributeRequest>(
    {
      enableDnsHostnames: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      enableDnsSupport: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      vpcId: s.string(),
      enableNetworkAddressUsageMetrics: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      _keysMap: {
        enableDnsHostnames: "EnableDnsHostnames",
        enableDnsSupport: "EnableDnsSupport",
        vpcId: "VpcId",
        enableNetworkAddressUsageMetrics: "EnableNetworkAddressUsageMetrics",
      },
    },
    { additionalProperties: s.json() },
  );
