import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostnameTypeSchema, type HostnameType } from "./hostname-type.js";

export type PrivateDnsNameOptionsResponse = {
  /** The type of hostname to assign to an instance. */
  hostnameType?: HostnameType;
  /** Indicates whether to respond to DNS queries for instance hostnames with DNS A records. */
  enableResourceNameDnsARecord?: boolean;
  /** Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records. */
  enableResourceNameDnsAaaaRecord?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateDnsNameOptionsResponseSchema: Schema<PrivateDnsNameOptionsResponse> =
  s.object<PrivateDnsNameOptionsResponse>(
    {
      hostnameType: s.optional(s.lazy(() => hostnameTypeSchema)),
      enableResourceNameDnsARecord: s.optional(s.boolean()),
      enableResourceNameDnsAaaaRecord: s.optional(s.boolean()),
      _keysMap: {
        hostnameType: "HostnameType",
        enableResourceNameDnsARecord: "EnableResourceNameDnsARecord",
        enableResourceNameDnsAaaaRecord: "EnableResourceNameDnsAAAARecord",
      },
    },
    { additionalProperties: s.json() },
  );
