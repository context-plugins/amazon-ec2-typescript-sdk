import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateVpcPeeringConnectionRequest = {
  /**
   * The Region code for the accepter VPC, if the accepter VPC is located in a Region other than the
   * Region in which you make the request. Default: The Region in which you make the request.
   */
  peerRegion?: string;
  /** The tags to assign to the peering connection. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the requester VPC. You must specify this parameter in the request. */
  vpcId: string;
  /**
   * The ID of the VPC with which you are creating the VPC peering connection. You must specify this
   * parameter in the request.
   */
  peerVpcId?: string;
  /**
   * The Amazon Web Services account ID of the owner of the accepter VPC. Default: Your Amazon Web
   * Services account ID
   */
  peerOwnerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcPeeringConnectionRequestSchema: Schema<CreateVpcPeeringConnectionRequest> =
  s.object<CreateVpcPeeringConnectionRequest>(
    {
      peerRegion: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      vpcId: s.string(),
      peerVpcId: s.optional(s.string()),
      peerOwnerId: s.optional(s.string()),
      _keysMap: {
        peerRegion: "PeerRegion",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        vpcId: "VpcId",
        peerVpcId: "PeerVpcId",
        peerOwnerId: "PeerOwnerId",
      },
    },
    { additionalProperties: s.json() },
  );
