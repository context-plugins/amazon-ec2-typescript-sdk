import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateSubnetCidrBlockRequest = {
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

export const associateSubnetCidrBlockRequestSchema: Schema<AssociateSubnetCidrBlockRequest> =
  s.object<AssociateSubnetCidrBlockRequest>(
    {
      ipv6IpamPoolId: s.optional(s.string()),
      ipv6NetmaskLength: s.optional(s.int()),
      subnetId: s.string(),
      ipv6CidrBlock: s.optional(s.string()),
      _keysMap: {
        ipv6IpamPoolId: "Ipv6IpamPoolId",
        ipv6NetmaskLength: "Ipv6NetmaskLength",
        subnetId: "SubnetId",
        ipv6CidrBlock: "Ipv6CidrBlock",
      },
    },
    { additionalProperties: s.json() },
  );
