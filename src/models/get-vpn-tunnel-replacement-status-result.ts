import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maintenanceDetailsSchema, type MaintenanceDetails } from "./maintenance-details.js";

export type GetVpnTunnelReplacementStatusResult = {
  /** The ID of the Site-to-Site VPN connection. */
  vpnConnectionId?: string;
  /** The ID of the transit gateway associated with the VPN connection. */
  transitGatewayId?: string;
  /** The ID of the customer gateway. */
  customerGatewayId?: string;
  /** The ID of the virtual private gateway. */
  vpnGatewayId?: string;
  /** The external IP address of the VPN tunnel. */
  vpnTunnelOutsideIpAddress?: string;
  maintenanceDetails?: MaintenanceDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpnTunnelReplacementStatusResultSchema: Schema<GetVpnTunnelReplacementStatusResult> =
  s.object<GetVpnTunnelReplacementStatusResult>(
    {
      vpnConnectionId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      customerGatewayId: s.optional(s.string()),
      vpnGatewayId: s.optional(s.string()),
      vpnTunnelOutsideIpAddress: s.optional(s.string()),
      maintenanceDetails: s.optional(s.lazy(() => maintenanceDetailsSchema)),
      _keysMap: {
        vpnConnectionId: "VpnConnectionId",
        transitGatewayId: "TransitGatewayId",
        customerGatewayId: "CustomerGatewayId",
        vpnGatewayId: "VpnGatewayId",
        vpnTunnelOutsideIpAddress: "VpnTunnelOutsideIpAddress",
        maintenanceDetails: "MaintenanceDetails",
      },
    },
    { additionalProperties: s.json() },
  );
