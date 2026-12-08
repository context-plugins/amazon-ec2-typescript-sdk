import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hostnameTypePublicdualstackdnsnameSchema,
  type HostnameTypePublicdualstackdnsname,
} from "./hostname-type-publicdualstackdnsname.js";

export type ActionModifyPublicIpDnsNameOptionsRequest = {
  /** @default "ModifyPublicIpDnsNameOptions" */
  action?: "ModifyPublicIpDnsNameOptions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** A network interface ID. */
  networkInterfaceId: string;
  /**
   * The public hostname type. For more information, see EC2 instance hostnames, DNS names, and
   * domains in the Amazon EC2 User Guide. public-dual-stack-dns-name: A dual-stack public hostname
   * for a network interface. Requests from within the VPC resolve to both the private IPv4 address
   * and the IPv6 Global Unicast Address of the network interface. Requests from the internet
   * resolve to both the public IPv4 and the IPv6 GUA address of the network interface.
   * public-ipv4-dns-name: An IPv4-enabled public hostname for a network interface. Requests from
   * within the VPC resolve to the private primary IPv4 add
   */
  hostnameType: HostnameTypePublicdualstackdnsname;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyPublicIpDnsNameOptionsRequestSchema: Schema<ActionModifyPublicIpDnsNameOptionsRequest> =
  s.object<ActionModifyPublicIpDnsNameOptionsRequest>(
    {
      action: s.defaulted(s.literal("ModifyPublicIpDnsNameOptions"), "ModifyPublicIpDnsNameOptions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInterfaceId: s.string(),
      hostnameType: hostnameTypePublicdualstackdnsnameSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInterfaceId: "NetworkInterfaceId",
        hostnameType: "HostnameType",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
