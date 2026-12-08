import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateSubnetCidrBlockRequest = {
  /** @default "AssociateSubnetCidrBlock" */
  action?: "AssociateSubnetCidrBlock";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** An IPv6 IPAM pool ID. */
  ipv6IpamPoolId?: string;
  /** An IPv6 netmask length. */
  ipv6NetmaskLength?: number;
  /** The ID of your subnet. */
  subnetId: string;
  /** The IPv6 CIDR block for your subnet. */
  ipv6CidrBlock?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateSubnetCidrBlockRequestSchema: Schema<ActionAssociateSubnetCidrBlockRequest> =
  s.object<ActionAssociateSubnetCidrBlockRequest>(
    {
      action: s.defaulted(s.literal("AssociateSubnetCidrBlock"), "AssociateSubnetCidrBlock"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      ipv6IpamPoolId: s.optional(s.string()),
      ipv6NetmaskLength: s.optional(s.int()),
      subnetId: s.string(),
      ipv6CidrBlock: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        ipv6IpamPoolId: "Ipv6IpamPoolId",
        ipv6NetmaskLength: "Ipv6NetmaskLength",
        subnetId: "SubnetId",
        ipv6CidrBlock: "Ipv6CidrBlock",
      },
    },
    { additionalProperties: s.json() },
  );
