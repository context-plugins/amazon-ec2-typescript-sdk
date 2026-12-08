import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-client-vpn-attachment-api.js";

export type TransitGatewayClientVpnAttachment = {
  /** The ID of the Transit Gateway attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the Transit Gateway. */
  transitGatewayId?: string;
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId?: string;
  /** The ID of the Amazon Web Services account that owns the Client VPN endpoint. */
  clientVpnOwnerId?: string;
  /** The state of the Transit Gateway attachment. */
  state?: StateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApi;
  /** The date and time the Transit Gateway attachment was created. */
  creationTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayClientVpnAttachmentSchema: Schema<TransitGatewayClientVpnAttachment> =
  s.object<TransitGatewayClientVpnAttachment>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      clientVpnEndpointId: s.optional(s.string()),
      clientVpnOwnerId: s.optional(s.string()),
      state: s.optional(
        s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayClientVpnAttachmentApiSchema),
      ),
      creationTime: s.optional(s.string()),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        transitGatewayId: "TransitGatewayId",
        clientVpnEndpointId: "ClientVpnEndpointId",
        clientVpnOwnerId: "ClientVpnOwnerId",
        state: "State",
        creationTime: "CreationTime",
      },
    },
    { additionalProperties: s.json() },
  );
