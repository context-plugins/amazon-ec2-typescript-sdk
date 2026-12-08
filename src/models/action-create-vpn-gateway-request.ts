import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateVpnGatewayRequest = {
  /** @default "CreateVpnGateway" */
  action?: "CreateVpnGateway";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The Availability Zone for the virtual private gateway. */
  availabilityZone?: string;
  /** The type of VPN connection this virtual private gateway supports. @default "ipsec.1" */
  type?: "ipsec.1";
  /** The tags to apply to the virtual private gateway. */
  tagSpecifications?: TagSpecification[];
  /**
   * A private Autonomous System Number (ASN) for the Amazon side of a BGP session. If you're using
   * a 16-bit ASN, it must be in the 64512 to 65534 range. If you're using a 32-bit ASN, it must be
   * in the 4200000000 to 4294967294 range. Default: 64512
   */
  amazonSideAsn?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVpnGatewayRequestSchema: Schema<ActionCreateVpnGatewayRequest> =
  s.object<ActionCreateVpnGatewayRequest>(
    {
      action: s.defaulted(s.literal("CreateVpnGateway"), "CreateVpnGateway"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      availabilityZone: s.optional(s.string()),
      type: s.defaulted(s.literal("ipsec.1"), "ipsec.1"),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      amazonSideAsn: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        availabilityZone: "AvailabilityZone",
        type: "Type",
        tagSpecifications: "TagSpecifications",
        amazonSideAsn: "AmazonSideAsn",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
