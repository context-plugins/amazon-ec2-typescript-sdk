import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hostnameTypePrivateDnsNameOptionsRequestSchema,
  type HostnameTypePrivateDnsNameOptionsRequest,
} from "./hostname-type-private-dns-name-options-request.js";

export type PrivateDnsNameOptionsRequest = {
  /**
   * The type of hostname for EC2 instances. For IPv4 only subnets, an instance DNS name must be
   * based on the instance IPv4 address. For IPv6 only subnets, an instance DNS name must be based
   * on the instance ID. For dual-stack subnets, you can specify whether DNS names use the instance
   * IPv4 address or the instance ID.
   */
  hostnameType?: HostnameTypePrivateDnsNameOptionsRequest;
  /** Indicates whether to respond to DNS queries for instance hostnames with DNS A records. */
  enableResourceNameDnsARecord?: boolean;
  /** Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records. */
  enableResourceNameDnsAaaaRecord?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateDnsNameOptionsRequestSchema: Schema<PrivateDnsNameOptionsRequest> =
  s.object<PrivateDnsNameOptionsRequest>(
    {
      hostnameType: s.optional(s.lazy(() => hostnameTypePrivateDnsNameOptionsRequestSchema)),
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
