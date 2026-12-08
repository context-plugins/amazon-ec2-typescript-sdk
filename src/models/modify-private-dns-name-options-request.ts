import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privateDnsHostnameTypeSchema, type PrivateDnsHostnameType } from "./private-dns-hostname-type.js";

export type ModifyPrivateDnsNameOptionsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the instance. */
  instanceId: string;
  /**
   * The type of hostname for EC2 instances. For IPv4 only subnets, an instance DNS name must be
   * based on the instance IPv4 address. For IPv6 only subnets, an instance DNS name must be based
   * on the instance ID. For dual-stack subnets, you can specify whether DNS names use the instance
   * IPv4 address or the instance ID.
   */
  privateDnsHostnameType?: PrivateDnsHostnameType;
  /** Indicates whether to respond to DNS queries for instance hostnames with DNS A records. */
  enableResourceNameDnsARecord?: boolean;
  /** Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records. */
  enableResourceNameDnsAaaaRecord?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyPrivateDnsNameOptionsRequestSchema: Schema<ModifyPrivateDnsNameOptionsRequest> =
  s.object<ModifyPrivateDnsNameOptionsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      privateDnsHostnameType: s.optional(s.lazy(() => privateDnsHostnameTypeSchema)),
      enableResourceNameDnsARecord: s.optional(s.boolean()),
      enableResourceNameDnsAaaaRecord: s.optional(s.boolean()),
      _keysMap: {
        dryRun: "DryRun",
        instanceId: "InstanceId",
        privateDnsHostnameType: "PrivateDnsHostnameType",
        enableResourceNameDnsARecord: "EnableResourceNameDnsARecord",
        enableResourceNameDnsAaaaRecord: "EnableResourceNameDnsAAAARecord",
      },
    },
    { additionalProperties: s.json() },
  );
