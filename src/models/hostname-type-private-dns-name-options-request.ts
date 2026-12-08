import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of hostname for EC2 instances. For IPv4 only subnets, an instance DNS name must be based
 * on the instance IPv4 address. For IPv6 only subnets, an instance DNS name must be based on the
 * instance ID. For dual-stack subnets, you can specify whether DNS names use the instance IPv4
 * address or the instance ID.
 */
export const HostnameTypePrivateDnsNameOptionsRequest = {
  IpName: "ip-name",
  ResourceName: "resource-name",
} as const;
export type HostnameTypePrivateDnsNameOptionsRequest =
  | (typeof HostnameTypePrivateDnsNameOptionsRequest)[keyof typeof HostnameTypePrivateDnsNameOptionsRequest]
  | (string & {});

export const hostnameTypePrivateDnsNameOptionsRequestSchema: EnumSchema<HostnameTypePrivateDnsNameOptionsRequest> =
  s.enumOf<HostnameTypePrivateDnsNameOptionsRequest>(HostnameTypePrivateDnsNameOptionsRequest);
