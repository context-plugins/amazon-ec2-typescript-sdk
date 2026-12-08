import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayConnectPeerApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayConnectPeerApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-connect-peer-api.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  transitGatewayConnectPeerConfigurationSchema,
  type TransitGatewayConnectPeerConfiguration,
} from "./transit-gateway-connect-peer-configuration.js";

export type TransitGatewayConnectPeer = {
  /** The ID of the Connect attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the Connect peer. */
  transitGatewayConnectPeerId?: string;
  /** The state of the Connect peer. */
  state?: StateAmazonElasticComputeCloudTransitGatewayConnectPeerApi;
  /** The creation time. */
  creationTime?: Date;
  connectPeerConfiguration?: TransitGatewayConnectPeerConfiguration;
  /** The tags for the Connect peer. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayConnectPeerSchema: Schema<TransitGatewayConnectPeer> =
  s.object<TransitGatewayConnectPeer>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      transitGatewayConnectPeerId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayConnectPeerApiSchema)),
      creationTime: s.optional(s.dateTime()),
      connectPeerConfiguration: s.optional(s.lazy(() => transitGatewayConnectPeerConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        transitGatewayConnectPeerId: "TransitGatewayConnectPeerId",
        state: "State",
        creationTime: "CreationTime",
        connectPeerConfiguration: "ConnectPeerConfiguration",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
