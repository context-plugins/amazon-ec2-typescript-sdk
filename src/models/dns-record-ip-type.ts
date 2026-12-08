import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The DNS records created for the endpoint. */
export const DnsRecordIpType = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  Ipv6: "ipv6",
  ServiceDefined: "service-defined",
} as const;
export type DnsRecordIpType = (typeof DnsRecordIpType)[keyof typeof DnsRecordIpType] | (string & {});

export const dnsRecordIpTypeSchema: EnumSchema<DnsRecordIpType> = s.enumOf<DnsRecordIpType>(DnsRecordIpType);
