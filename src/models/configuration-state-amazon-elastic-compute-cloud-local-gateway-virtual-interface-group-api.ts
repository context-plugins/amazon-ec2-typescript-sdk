import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the local gateway virtual interface group. */
export const ConfigurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApi = {
  Pending: "pending",
  Incomplete: "incomplete",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type ConfigurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApi =
  | (typeof ConfigurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApi)[keyof typeof ConfigurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApi]
  | (string & {});

export const configurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApiSchema: EnumSchema<ConfigurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApi> =
  s.enumOf<ConfigurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApi>(
    ConfigurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApi,
  );
