import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkInterfaceIpv6Address = {
  /** The IPv6 address. */
  ipv6Address?: string;
  /**
   * An IPv6-enabled public hostname for a network interface. Requests from within the VPC or from
   * the internet resolve to the IPv6 GUA of the network interface. For more information, see EC2
   * instance hostnames, DNS names, and domains in the Amazon EC2 User Guide.
   */
  publicIpv6DnsName?: string;
  /**
   * Determines if an IPv6 address associated with a network interface is the primary IPv6 address.
   * When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will be made the
   * primary IPv6 address until the instance is terminated or the network interface is detached. For
   * more information, see ModifyNetworkInterfaceAttribute.
   */
  isPrimaryIpv6?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceIpv6AddressSchema: Schema<NetworkInterfaceIpv6Address> =
  s.object<NetworkInterfaceIpv6Address>(
    {
      ipv6Address: s.optional(s.string()),
      publicIpv6DnsName: s.optional(s.string()),
      isPrimaryIpv6: s.optional(s.boolean()),
      _keysMap: {
        ipv6Address: "Ipv6Address",
        publicIpv6DnsName: "PublicIpv6DnsName",
        isPrimaryIpv6: "IsPrimaryIpv6",
      },
    },
    { additionalProperties: s.json() },
  );
