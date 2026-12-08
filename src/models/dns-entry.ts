import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DnsEntry = {
  /** The DNS name. */
  dnsName?: string;
  /** The ID of the private hosted zone. */
  hostedZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsEntrySchema: Schema<DnsEntry> = s.object<DnsEntry>(
  {
    dnsName: s.optional(s.string()),
    hostedZoneId: s.optional(s.string()),
    _keysMap: {
      dnsName: "DnsName",
      hostedZoneId: "HostedZoneId",
    },
  },
  { additionalProperties: s.json() },
);
