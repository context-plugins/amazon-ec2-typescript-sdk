import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of network interface. The default is interface. If you specify efa-only, do not assign
 * any IP addresses to the network interface. EFA-only network interfaces do not support IP
 * addresses. The only supported values are interface, efa, efa-only, and trunk.
 */
export const InterfaceTypeAmazonElasticComputeCloudNetworkInterfaceApi = {
  Efa: "efa",
  EfaOnly: "efa-only",
  Branch: "branch",
  Trunk: "trunk",
} as const;
export type InterfaceTypeAmazonElasticComputeCloudNetworkInterfaceApi =
  | (typeof InterfaceTypeAmazonElasticComputeCloudNetworkInterfaceApi)[keyof typeof InterfaceTypeAmazonElasticComputeCloudNetworkInterfaceApi]
  | (string & {});

export const interfaceTypeAmazonElasticComputeCloudNetworkInterfaceApiSchema: EnumSchema<InterfaceTypeAmazonElasticComputeCloudNetworkInterfaceApi> =
  s.enumOf<InterfaceTypeAmazonElasticComputeCloudNetworkInterfaceApi>(
    InterfaceTypeAmazonElasticComputeCloudNetworkInterfaceApi,
  );
