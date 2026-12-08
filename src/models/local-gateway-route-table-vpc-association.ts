import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type LocalGatewayRouteTableVpcAssociation = {
  /** The ID of the association. */
  localGatewayRouteTableVpcAssociationId?: string;
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId?: string;
  /** The Amazon Resource Name (ARN) of the local gateway route table for the association. */
  localGatewayRouteTableArn?: string;
  /** The ID of the local gateway. */
  localGatewayId?: string;
  /** The ID of the VPC. */
  vpcId?: string;
  /**
   * The ID of the Amazon Web Services account that owns the local gateway route table for the
   * association.
   */
  ownerId?: string;
  /** The state of the association. */
  state?: string;
  /** The tags assigned to the association. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localGatewayRouteTableVpcAssociationSchema: Schema<LocalGatewayRouteTableVpcAssociation> =
  s.object<LocalGatewayRouteTableVpcAssociation>(
    {
      localGatewayRouteTableVpcAssociationId: s.optional(s.string()),
      localGatewayRouteTableId: s.optional(s.string()),
      localGatewayRouteTableArn: s.optional(s.string()),
      localGatewayId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      state: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        localGatewayRouteTableVpcAssociationId: "LocalGatewayRouteTableVpcAssociationId",
        localGatewayRouteTableId: "LocalGatewayRouteTableId",
        localGatewayRouteTableArn: "LocalGatewayRouteTableArn",
        localGatewayId: "LocalGatewayId",
        vpcId: "VpcId",
        ownerId: "OwnerId",
        state: "State",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
