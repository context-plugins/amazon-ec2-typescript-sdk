import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  vpnConnectionOptionsSpecificationSchema,
  type VpnConnectionOptionsSpecification,
} from "./vpn-connection-options-specification.js";

export type ActionCreateVpnConnectionRequest = {
  /** @default "CreateVpnConnection" */
  action?: "CreateVpnConnection";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the customer gateway. */
  customerGatewayId: string;
  /** The type of VPN connection (ipsec.1). */
  type: string;
  /**
   * The ID of the virtual private gateway. If you specify a virtual private gateway, you cannot
   * specify a transit gateway.
   */
  vpnGatewayId?: string;
  /**
   * The ID of the transit gateway. If you specify a transit gateway, you cannot specify a virtual
   * private gateway.
   */
  transitGatewayId?: string;
  /** The ID of the VPN concentrator to associate with the VPN connection. */
  vpnConcentratorId?: string;
  /** The tags to apply to the VPN connection. */
  tagSpecifications?: TagSpecification[];
  /**
   * Specifies the storage mode for the pre-shared key (PSK). Valid values are Standard" (stored in
   * the Site-to-Site VPN service) or SecretsManager (stored in Amazon Web Services Secrets
   * Manager).
   */
  preSharedKeyStorage?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  options?: VpnConnectionOptionsSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVpnConnectionRequestSchema: Schema<ActionCreateVpnConnectionRequest> =
  s.object<ActionCreateVpnConnectionRequest>(
    {
      action: s.defaulted(s.literal("CreateVpnConnection"), "CreateVpnConnection"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      customerGatewayId: s.string(),
      type: s.string(),
      vpnGatewayId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      vpnConcentratorId: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      preSharedKeyStorage: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      options: s.optional(s.lazy(() => vpnConnectionOptionsSpecificationSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        customerGatewayId: "CustomerGatewayId",
        type: "Type",
        vpnGatewayId: "VpnGatewayId",
        transitGatewayId: "TransitGatewayId",
        vpnConcentratorId: "VpnConcentratorId",
        tagSpecifications: "TagSpecifications",
        preSharedKeyStorage: "PreSharedKeyStorage",
        dryRun: "DryRun",
        options: "Options",
      },
    },
    { additionalProperties: s.json() },
  );
