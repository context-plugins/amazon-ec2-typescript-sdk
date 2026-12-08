import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CustomerGateway = {
  /** The Amazon Resource Name (ARN) for the customer gateway certificate. */
  certificateArn?: string;
  /** The name of customer gateway device. */
  deviceName?: string;
  /** Any tags assigned to the customer gateway. */
  tags?: Tag[];
  /**
   * The customer gateway device's Border Gateway Protocol (BGP) Autonomous System Number (ASN).
   * Valid values: 2,147,483,648 to 4,294,967,295
   */
  bgpAsnExtended?: string;
  /** The ID of the customer gateway. */
  customerGatewayId?: string;
  /** The current state of the customer gateway (pending | available | deleting | deleted). */
  state?: string;
  /** The type of VPN connection the customer gateway supports (ipsec.1). */
  type?: string;
  /**
   * The IP address for the customer gateway device's outside interface. The address must be static.
   * If OutsideIpAddressType in your VPN connection options is set to PrivateIpv4, you can use an
   * RFC6598 or RFC1918 private IPv4 address. If OutsideIpAddressType is set to PublicIpv4, you can
   * use a public IPv4 address. If OutsideIpAddressType is set to Ipv6, you can use a public IPv6
   * address.
   */
  ipAddress?: string;
  /**
   * The customer gateway device's Border Gateway Protocol (BGP) Autonomous System Number (ASN).
   * Valid values: 1 to 2,147,483,647
   */
  bgpAsn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerGatewaySchema: Schema<CustomerGateway> = s.object<CustomerGateway>(
  {
    certificateArn: s.optional(s.string()),
    deviceName: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    bgpAsnExtended: s.optional(s.string()),
    customerGatewayId: s.optional(s.string()),
    state: s.optional(s.string()),
    type: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    bgpAsn: s.optional(s.string()),
    _keysMap: {
      certificateArn: "CertificateArn",
      deviceName: "DeviceName",
      tags: "Tags",
      bgpAsnExtended: "BgpAsnExtended",
      customerGatewayId: "CustomerGatewayId",
      state: "State",
      type: "Type",
      ipAddress: "IpAddress",
      bgpAsn: "BgpAsn",
    },
  },
  { additionalProperties: s.json() },
);
