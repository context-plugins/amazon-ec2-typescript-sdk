import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { peeringAttachmentStatusSchema, type PeeringAttachmentStatus } from "./peering-attachment-status.js";
import { peeringTgwInfoSchema, type PeeringTgwInfo } from "./peering-tgw-info.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-peering-attachment-api.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  transitGatewayPeeringAttachmentOptionsSchema,
  type TransitGatewayPeeringAttachmentOptions,
} from "./transit-gateway-peering-attachment-options.js";

export type TransitGatewayPeeringAttachment = {
  /** The ID of the transit gateway peering attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the accepter transit gateway attachment. */
  accepterTransitGatewayAttachmentId?: string;
  requesterTgwInfo?: PeeringTgwInfo;
  accepterTgwInfo?: PeeringTgwInfo;
  options?: TransitGatewayPeeringAttachmentOptions;
  status?: PeeringAttachmentStatus;
  /**
   * The state of the transit gateway peering attachment. Note that the initiating state has been
   * deprecated.
   */
  state?: StateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApi;
  /** The time the transit gateway peering attachment was created. */
  creationTime?: Date;
  /** The tags for the transit gateway peering attachment. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPeeringAttachmentSchema: Schema<TransitGatewayPeeringAttachment> =
  s.object<TransitGatewayPeeringAttachment>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      accepterTransitGatewayAttachmentId: s.optional(s.string()),
      requesterTgwInfo: s.optional(s.lazy(() => peeringTgwInfoSchema)),
      accepterTgwInfo: s.optional(s.lazy(() => peeringTgwInfoSchema)),
      options: s.optional(s.lazy(() => transitGatewayPeeringAttachmentOptionsSchema)),
      status: s.optional(s.lazy(() => peeringAttachmentStatusSchema)),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayPeeringAttachmentApiSchema)),
      creationTime: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        accepterTransitGatewayAttachmentId: "AccepterTransitGatewayAttachmentId",
        requesterTgwInfo: "RequesterTgwInfo",
        accepterTgwInfo: "AccepterTgwInfo",
        options: "Options",
        status: "Status",
        state: "State",
        creationTime: "CreationTime",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
