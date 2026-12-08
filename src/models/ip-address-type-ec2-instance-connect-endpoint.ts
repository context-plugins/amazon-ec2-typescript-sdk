import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP address type of the endpoint. */
export const IpAddressTypeEc2InstanceConnectEndpoint = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeEc2InstanceConnectEndpoint =
  | (typeof IpAddressTypeEc2InstanceConnectEndpoint)[keyof typeof IpAddressTypeEc2InstanceConnectEndpoint]
  | (string & {});

export const ipAddressTypeEc2InstanceConnectEndpointSchema: EnumSchema<IpAddressTypeEc2InstanceConnectEndpoint> =
  s.enumOf<IpAddressTypeEc2InstanceConnectEndpoint>(IpAddressTypeEc2InstanceConnectEndpoint);
