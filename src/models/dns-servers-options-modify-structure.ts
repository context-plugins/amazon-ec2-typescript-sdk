import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DnsServersOptionsModifyStructure = {
  /**
   * The IPv4 address range, in CIDR notation, of the DNS servers to be used. You can specify up to
   * two DNS servers. Ensure that the DNS servers can be reached by the clients. The specified
   * values overwrite the existing values.
   */
  customDnsServers?: string[];
  /**
   * Indicates whether DNS servers should be used. Specify False to delete the existing DNS servers.
   */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsServersOptionsModifyStructureSchema: Schema<DnsServersOptionsModifyStructure> =
  s.object<DnsServersOptionsModifyStructure>(
    {
      customDnsServers: s.optional(s.array(s.string())),
      enabled: s.optional(s.boolean()),
      _keysMap: {
        customDnsServers: "CustomDnsServers",
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );
