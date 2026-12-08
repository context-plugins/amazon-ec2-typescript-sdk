import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipSourceSchema, type IpSource } from "./ip-source.js";
import { ipv6AddressAttributeSchema, type Ipv6AddressAttribute } from "./ipv6-address-attribute.js";
import { vpcCidrBlockStateSchema, type VpcCidrBlockState } from "./vpc-cidr-block-state.js";

export type VpcIpv6CidrBlockAssociation = {
  /** The association ID for the IPv6 CIDR block. */
  associationId?: string;
  /** The IPv6 CIDR block. */
  ipv6CidrBlock?: string;
  ipv6CidrBlockState?: VpcCidrBlockState;
  /**
   * The name of the unique set of Availability Zones, Local Zones, or Wavelength Zones from which
   * Amazon Web Services advertises IP addresses, for example, us-east-1-wl1-bos-wlz-1.
   */
  networkBorderGroup?: string;
  /** The ID of the IPv6 address pool from which the IPv6 CIDR block is allocated. */
  ipv6Pool?: string;
  /**
   * Public IPv6 addresses are those advertised on the internet from Amazon Web Services. Private IP
   * addresses are not and cannot be advertised on the internet from Amazon Web Services.
   */
  ipv6AddressAttribute?: Ipv6AddressAttribute;
  /**
   * The source that allocated the IP address space. byoip or amazon indicates public IP address
   * space allocated by Amazon or space that you have allocated with Bring your own IP (BYOIP). none
   * indicates private space.
   */
  ipSource?: IpSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcIpv6CidrBlockAssociationSchema: Schema<VpcIpv6CidrBlockAssociation> =
  s.object<VpcIpv6CidrBlockAssociation>(
    {
      associationId: s.optional(s.string()),
      ipv6CidrBlock: s.optional(s.string()),
      ipv6CidrBlockState: s.optional(s.lazy(() => vpcCidrBlockStateSchema)),
      networkBorderGroup: s.optional(s.string()),
      ipv6Pool: s.optional(s.string()),
      ipv6AddressAttribute: s.optional(s.lazy(() => ipv6AddressAttributeSchema)),
      ipSource: s.optional(s.lazy(() => ipSourceSchema)),
      _keysMap: {
        associationId: "AssociationId",
        ipv6CidrBlock: "Ipv6CidrBlock",
        ipv6CidrBlockState: "Ipv6CidrBlockState",
        networkBorderGroup: "NetworkBorderGroup",
        ipv6Pool: "Ipv6Pool",
        ipv6AddressAttribute: "Ipv6AddressAttribute",
        ipSource: "IpSource",
      },
    },
    { additionalProperties: s.json() },
  );
