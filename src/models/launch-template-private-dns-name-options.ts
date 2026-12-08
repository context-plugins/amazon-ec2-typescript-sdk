import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hostnameTypeLaunchTemplatePrivateDnsNameOptionsSchema,
  type HostnameTypeLaunchTemplatePrivateDnsNameOptions,
} from "./hostname-type-launch-template-private-dns-name-options.js";

export type LaunchTemplatePrivateDnsNameOptions = {
  /** The type of hostname to assign to an instance. */
  hostnameType?: HostnameTypeLaunchTemplatePrivateDnsNameOptions;
  /** Indicates whether to respond to DNS queries for instance hostnames with DNS A records. */
  enableResourceNameDnsARecord?: boolean;
  /** Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records. */
  enableResourceNameDnsAaaaRecord?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplatePrivateDnsNameOptionsSchema: Schema<LaunchTemplatePrivateDnsNameOptions> =
  s.object<LaunchTemplatePrivateDnsNameOptions>(
    {
      hostnameType: s.optional(s.lazy(() => hostnameTypeLaunchTemplatePrivateDnsNameOptionsSchema)),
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
