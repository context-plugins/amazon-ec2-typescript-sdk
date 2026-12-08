import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The public hostname type. For more information, see EC2 instance hostnames, DNS names, and
 * domains in the Amazon EC2 User Guide. public-dual-stack-dns-name: A dual-stack public hostname
 * for a network interface. Requests from within the VPC resolve to both the private IPv4 address
 * and the IPv6 Global Unicast Address of the network interface. Requests from the internet resolve
 * to both the public IPv4 and the IPv6 GUA address of the network interface. public-ipv4-dns-name:
 * An IPv4-enabled public hostname for a network interface. Requests from within the VPC resolve to
 * the private primary IPv4 add
 */
export const HostnameTypePublicdualstackdnsname = {
  PublicDualStackDnsName: "public-dual-stack-dns-name",
  PublicIpv4DnsName: "public-ipv4-dns-name",
  PublicIpv6DnsName: "public-ipv6-dns-name",
} as const;
export type HostnameTypePublicdualstackdnsname =
  | (typeof HostnameTypePublicdualstackdnsname)[keyof typeof HostnameTypePublicdualstackdnsname]
  | (string & {});

export const hostnameTypePublicdualstackdnsnameSchema: EnumSchema<HostnameTypePublicdualstackdnsname> =
  s.enumOf<HostnameTypePublicdualstackdnsname>(HostnameTypePublicdualstackdnsname);
