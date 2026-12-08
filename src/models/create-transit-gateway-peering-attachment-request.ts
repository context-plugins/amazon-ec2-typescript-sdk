import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createTransitGatewayPeeringAttachmentRequestOptionsSchema,
  type CreateTransitGatewayPeeringAttachmentRequestOptions,
} from "./create-transit-gateway-peering-attachment-request-options.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateTransitGatewayPeeringAttachmentRequest = {
  /** The ID of the transit gateway. */
  transitGatewayId: string;
  /** The ID of the peer transit gateway with which to create the peering attachment. */
  peerTransitGatewayId: string;
  /** The ID of the Amazon Web Services account that owns the peer transit gateway. */
  peerAccountId: string;
  /** The Region where the peer transit gateway is located. */
  peerRegion: string;
  options?: CreateTransitGatewayPeeringAttachmentRequestOptions;
  /** The tags to apply to the transit gateway peering attachment. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayPeeringAttachmentRequestSchema: Schema<CreateTransitGatewayPeeringAttachmentRequest> =
  s.object<CreateTransitGatewayPeeringAttachmentRequest>(
    {
      transitGatewayId: s.string(),
      peerTransitGatewayId: s.string(),
      peerAccountId: s.string(),
      peerRegion: s.string(),
      options: s.optional(s.lazy(() => createTransitGatewayPeeringAttachmentRequestOptionsSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayId: "TransitGatewayId",
        peerTransitGatewayId: "PeerTransitGatewayId",
        peerAccountId: "PeerAccountId",
        peerRegion: "PeerRegion",
        options: "Options",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
