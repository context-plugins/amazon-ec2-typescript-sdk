import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublicIpDnsNameOptions = {
  /**
   * The public hostname type. For more information, see EC2 instance hostnames, DNS names, and
   * domains in the Amazon EC2 User Guide.
   */
  dnsHostnameType?: string;
  /**
   * An IPv4-enabled public hostname for a network interface. Requests from within the VPC resolve
   * to the private primary IPv4 address of the network interface. Requests from the internet
   * resolve to the public IPv4 address of the network interface.
   */
  publicIpv4DnsName?: string;
  /**
   * An IPv6-enabled public hostname for a network interface. Requests from within the VPC or from
   * the internet resolve to the IPv6 GUA of the network interface.
   */
  publicIpv6DnsName?: string;
  /**
   * A dual-stack public hostname for a network interface. Requests from within the VPC resolve to
   * both the private IPv4 address and the IPv6 Global Unicast Address of the network interface.
   * Requests from the internet resolve to both the public IPv4 and the IPv6 GUA address of the
   * network interface.
   */
  publicDualStackDnsName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicIpDnsNameOptionsSchema: Schema<PublicIpDnsNameOptions> = s.object<PublicIpDnsNameOptions>(
  {
    dnsHostnameType: s.optional(s.string()),
    publicIpv4DnsName: s.optional(s.string()),
    publicIpv6DnsName: s.optional(s.string()),
    publicDualStackDnsName: s.optional(s.string()),
    _keysMap: {
      dnsHostnameType: "DnsHostnameType",
      publicIpv4DnsName: "PublicIpv4DnsName",
      publicIpv6DnsName: "PublicIpv6DnsName",
      publicDualStackDnsName: "PublicDualStackDnsName",
    },
  },
  { additionalProperties: s.json() },
);
