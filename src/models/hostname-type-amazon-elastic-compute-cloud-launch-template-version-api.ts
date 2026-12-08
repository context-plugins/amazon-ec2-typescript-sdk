import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of hostname for Amazon EC2 instances. For IPv4 only subnets, an instance DNS name must
 * be based on the instance IPv4 address. For IPv6 native subnets, an instance DNS name must be
 * based on the instance ID. For dual-stack subnets, you can specify whether DNS names use the
 * instance IPv4 address or the instance ID.
 */
export const HostnameTypeAmazonElasticComputeCloudLaunchTemplateVersionApi = {
  IpName: "ip-name",
  ResourceName: "resource-name",
} as const;
export type HostnameTypeAmazonElasticComputeCloudLaunchTemplateVersionApi =
  | (typeof HostnameTypeAmazonElasticComputeCloudLaunchTemplateVersionApi)[keyof typeof HostnameTypeAmazonElasticComputeCloudLaunchTemplateVersionApi]
  | (string & {});

export const hostnameTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema: EnumSchema<HostnameTypeAmazonElasticComputeCloudLaunchTemplateVersionApi> =
  s.enumOf<HostnameTypeAmazonElasticComputeCloudLaunchTemplateVersionApi>(
    HostnameTypeAmazonElasticComputeCloudLaunchTemplateVersionApi,
  );
