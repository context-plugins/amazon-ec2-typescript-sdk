import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateCustomerGatewayRequest = {
  /** @default "CreateCustomerGateway" */
  action?: "CreateCustomerGateway";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * For customer gateway devices that support BGP, specify the device's ASN. You must specify
   * either BgpAsn or BgpAsnExtended when creating the customer gateway. If the ASN is larger than
   * 2,147,483,647, you must use BgpAsnExtended. Default: 65000 Valid values: 1 to 2,147,483,647
   */
  bgpAsn?: number;
  /**
   * This member has been deprecated. The Internet-routable IP address for the customer gateway's
   * outside interface. The address must be static.
   */
  publicIp?: string;
  /** The Amazon Resource Name (ARN) for the customer gateway certificate. */
  certificateArn?: string;
  /**
   * The type of VPN connection that this customer gateway supports (ipsec.1).
   *
   * @default "ipsec.1"
   */
  type?: "ipsec.1";
  /** The tags to apply to the customer gateway. */
  tagSpecifications?: TagSpecification[];
  /** A name for the customer gateway device. Length Constraints: Up to 255 characters. */
  deviceName?: string;
  /**
   * The IP address for the customer gateway device's outside interface. The address must be static.
   * If OutsideIpAddressType in your VPN connection options is set to PrivateIpv4, you can use an
   * RFC6598 or RFC1918 private IPv4 address. If OutsideIpAddressType is set to Ipv6, you can use an
   * IPv6 address.
   */
  ipAddress?: string;
  /**
   * For customer gateway devices that support BGP, specify the device's ASN. You must specify
   * either BgpAsn or BgpAsnExtended when creating the customer gateway. If the ASN is larger than
   * 2,147,483,647, you must use BgpAsnExtended. Valid values: 2,147,483,648 to 4,294,967,295
   */
  bgpAsnExtended?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateCustomerGatewayRequestSchema: Schema<ActionCreateCustomerGatewayRequest> =
  s.object<ActionCreateCustomerGatewayRequest>(
    {
      action: s.defaulted(s.literal("CreateCustomerGateway"), "CreateCustomerGateway"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      bgpAsn: s.optional(s.int()),
      publicIp: s.optional(s.string()),
      certificateArn: s.optional(s.string()),
      type: s.defaulted(s.literal("ipsec.1"), "ipsec.1"),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      deviceName: s.optional(s.string()),
      ipAddress: s.optional(s.string()),
      bgpAsnExtended: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        bgpAsn: "BgpAsn",
        publicIp: "PublicIp",
        certificateArn: "CertificateArn",
        type: "Type",
        tagSpecifications: "TagSpecifications",
        deviceName: "DeviceName",
        ipAddress: "IpAddress",
        bgpAsnExtended: "BgpAsnExtended",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
