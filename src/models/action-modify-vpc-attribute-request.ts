import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";

export type ActionModifyVpcAttributeRequest = {
  /** @default "ModifyVpcAttribute" */
  action?: "ModifyVpcAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  enableDnsHostnames?: AttributeBooleanValue;
  enableDnsSupport?: AttributeBooleanValue;
  /** The ID of the VPC. */
  vpcId: string;
  enableNetworkAddressUsageMetrics?: AttributeBooleanValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpcAttributeRequestSchema: Schema<ActionModifyVpcAttributeRequest> =
  s.object<ActionModifyVpcAttributeRequest>(
    {
      action: s.defaulted(s.literal("ModifyVpcAttribute"), "ModifyVpcAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      enableDnsHostnames: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      enableDnsSupport: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      vpcId: s.string(),
      enableNetworkAddressUsageMetrics: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        enableDnsHostnames: "EnableDnsHostnames",
        enableDnsSupport: "EnableDnsSupport",
        vpcId: "VpcId",
        enableNetworkAddressUsageMetrics: "EnableNetworkAddressUsageMetrics",
      },
    },
    { additionalProperties: s.json() },
  );
