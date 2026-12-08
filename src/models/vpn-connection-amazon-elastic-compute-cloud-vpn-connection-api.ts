import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayAssociationStateSchema, type GatewayAssociationState } from "./gateway-association-state.js";
import { stateVpnConnectionSchema, type StateVpnConnection } from "./state-vpn-connection.js";
import { tagSchema, type Tag } from "./tag.js";
import { typeVpnConnectionSchema, type TypeVpnConnection } from "./type-vpn-connection.js";
import { vgwTelemetrySchema, type VgwTelemetry } from "./vgw-telemetry.js";
import {
  vpnConnectionOptionsAmazonElasticComputeCloudVpnConnectionApiSchema,
  type VpnConnectionOptionsAmazonElasticComputeCloudVpnConnectionApi,
} from "./vpn-connection-options-amazon-elastic-compute-cloud-vpn-connection-api.js";
import { vpnStaticRouteSchema, type VpnStaticRoute } from "./vpn-static-route.js";

export type VpnConnectionAmazonElasticComputeCloudVpnConnectionApi = {
  /**
   * The category of the VPN connection. A value of VPN indicates an Amazon Web Services VPN
   * connection. A value of VPN-Classic indicates an Amazon Web Services Classic VPN connection.
   */
  category?: string;
  /** The ID of the transit gateway associated with the VPN connection. */
  transitGatewayId?: string;
  /** The ID of the VPN concentrator associated with the VPN connection. */
  vpnConcentratorId?: string;
  /** The ARN of the core network. */
  coreNetworkArn?: string;
  /** The ARN of the core network attachment. */
  coreNetworkAttachmentArn?: string;
  /** The current state of the gateway association. */
  gatewayAssociationState?: GatewayAssociationState;
  options?: VpnConnectionOptionsAmazonElasticComputeCloudVpnConnectionApi;
  /** The static routes associated with the VPN connection. */
  routes?: VpnStaticRoute[];
  /** Any tags assigned to the VPN connection. */
  tags?: Tag[];
  /** Information about the VPN tunnel. */
  vgwTelemetry?: VgwTelemetry[];
  /**
   * The Amazon Resource Name (ARN) of the Secrets Manager secret storing the pre-shared key(s) for
   * the VPN connection.
   */
  preSharedKeyArn?: string;
  /** The ID of the VPN connection. */
  vpnConnectionId?: string;
  /** The current state of the VPN connection. */
  state?: StateVpnConnection;
  /**
   * The configuration information for the VPN connection's customer gateway (in the native XML
   * format). This element is always present in the CreateVpnConnection response; however, it's
   * present in the DescribeVpnConnections response only if the VPN connection is in the pending or
   * available state.
   */
  customerGatewayConfiguration?: string;
  /** The type of VPN connection. */
  type?: TypeVpnConnection;
  /** The ID of the customer gateway at your end of the VPN connection. */
  customerGatewayId?: string;
  /**
   * The ID of the virtual private gateway at the Amazon Web Services side of the VPN connection.
   */
  vpnGatewayId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpnConnectionAmazonElasticComputeCloudVpnConnectionApiSchema: Schema<VpnConnectionAmazonElasticComputeCloudVpnConnectionApi> =
  s.object<VpnConnectionAmazonElasticComputeCloudVpnConnectionApi>(
    {
      category: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      vpnConcentratorId: s.optional(s.string()),
      coreNetworkArn: s.optional(s.string()),
      coreNetworkAttachmentArn: s.optional(s.string()),
      gatewayAssociationState: s.optional(s.lazy(() => gatewayAssociationStateSchema)),
      options: s.optional(s.lazy(() => vpnConnectionOptionsAmazonElasticComputeCloudVpnConnectionApiSchema)),
      routes: s.optional(s.array(s.lazy(() => vpnStaticRouteSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      vgwTelemetry: s.optional(s.array(s.lazy(() => vgwTelemetrySchema))),
      preSharedKeyArn: s.optional(s.string()),
      vpnConnectionId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateVpnConnectionSchema)),
      customerGatewayConfiguration: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeVpnConnectionSchema)),
      customerGatewayId: s.optional(s.string()),
      vpnGatewayId: s.optional(s.string()),
      _keysMap: {
        category: "Category",
        transitGatewayId: "TransitGatewayId",
        vpnConcentratorId: "VpnConcentratorId",
        coreNetworkArn: "CoreNetworkArn",
        coreNetworkAttachmentArn: "CoreNetworkAttachmentArn",
        gatewayAssociationState: "GatewayAssociationState",
        options: "Options",
        routes: "Routes",
        tags: "Tags",
        vgwTelemetry: "VgwTelemetry",
        preSharedKeyArn: "PreSharedKeyArn",
        vpnConnectionId: "VpnConnectionId",
        state: "State",
        customerGatewayConfiguration: "CustomerGatewayConfiguration",
        type: "Type",
        customerGatewayId: "CustomerGatewayId",
        vpnGatewayId: "VpnGatewayId",
      },
    },
    { additionalProperties: s.json() },
  );
