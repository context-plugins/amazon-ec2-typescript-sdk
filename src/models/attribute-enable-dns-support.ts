import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The VPC attribute. */
export const AttributeEnableDnsSupport = {
  EnableDnsSupport: "enableDnsSupport",
  EnableDnsHostnames: "enableDnsHostnames",
  EnableNetworkAddressUsageMetrics: "enableNetworkAddressUsageMetrics",
} as const;
export type AttributeEnableDnsSupport =
  | (typeof AttributeEnableDnsSupport)[keyof typeof AttributeEnableDnsSupport]
  | (string & {});

export const attributeEnableDnsSupportSchema: EnumSchema<AttributeEnableDnsSupport> =
  s.enumOf<AttributeEnableDnsSupport>(AttributeEnableDnsSupport);
