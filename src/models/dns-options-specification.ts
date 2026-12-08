import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsRecordIpTypeSchema, type DnsRecordIpType } from "./dns-record-ip-type.js";

export type DnsOptionsSpecification = {
  /** The DNS records created for the endpoint. */
  dnsRecordIpType?: DnsRecordIpType;
  /**
   * Indicates whether to enable private DNS only for inbound endpoints. This option is available
   * only for services that support both gateway and interface endpoints. It routes traffic that
   * originates from the VPC to the gateway endpoint and traffic that originates from on-premises to
   * the interface endpoint.
   */
  privateDnsOnlyForInboundResolverEndpoint?: boolean;
  /**
   * The preference for which private domains have a private hosted zone created for and associated
   * with the specified VPC. Only supported when private DNS is enabled and when the VPC endpoint
   * type is ServiceNetwork or Resource. ALL_DOMAINS - VPC Lattice provisions private hosted zones
   * for all custom domain names. VERIFIED_DOMAINS_ONLY - VPC Lattice provisions a private hosted
   * zone only if custom domain name has been verified by the provider.
   * VERIFIED_DOMAINS_AND_SPECIFIED_DOMAINS - VPC Lattice provisions private hosted zones for all
   * verified custom domain names and other domain names that the reso
   */
  privateDnsPreference?: string;
  /**
   * Indicates which of the private domains to create private hosted zones for and associate with
   * the specified VPC. Only supported when private DNS is enabled and the private DNS preference is
   * verified-domains-and-specified-domains or specified-domains-only.
   */
  privateDnsSpecifiedDomains?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsOptionsSpecificationSchema: Schema<DnsOptionsSpecification> =
  s.object<DnsOptionsSpecification>(
    {
      dnsRecordIpType: s.optional(s.lazy(() => dnsRecordIpTypeSchema)),
      privateDnsOnlyForInboundResolverEndpoint: s.optional(s.boolean()),
      privateDnsPreference: s.optional(s.string()),
      privateDnsSpecifiedDomains: s.optional(s.array(s.string())),
      _keysMap: {
        dnsRecordIpType: "DnsRecordIpType",
        privateDnsOnlyForInboundResolverEndpoint: "PrivateDnsOnlyForInboundResolverEndpoint",
        privateDnsPreference: "PrivateDnsPreference",
        privateDnsSpecifiedDomains: "PrivateDnsSpecifiedDomains",
      },
    },
    { additionalProperties: s.json() },
  );
