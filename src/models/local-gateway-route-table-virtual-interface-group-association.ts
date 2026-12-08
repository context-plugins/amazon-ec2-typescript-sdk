import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type LocalGatewayRouteTableVirtualInterfaceGroupAssociation = {
  /** The ID of the association. */
  localGatewayRouteTableVirtualInterfaceGroupAssociationId?: string;
  /** The ID of the virtual interface group. */
  localGatewayVirtualInterfaceGroupId?: string;
  /** The ID of the local gateway. */
  localGatewayId?: string;
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId?: string;
  /**
   * The Amazon Resource Name (ARN) of the local gateway route table for the virtual interface
   * group.
   */
  localGatewayRouteTableArn?: string;
  /**
   * The ID of the Amazon Web Services account that owns the local gateway virtual interface group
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

export const localGatewayRouteTableVirtualInterfaceGroupAssociationSchema: Schema<LocalGatewayRouteTableVirtualInterfaceGroupAssociation> =
  s.object<LocalGatewayRouteTableVirtualInterfaceGroupAssociation>(
    {
      localGatewayRouteTableVirtualInterfaceGroupAssociationId: s.optional(s.string()),
      localGatewayVirtualInterfaceGroupId: s.optional(s.string()),
      localGatewayId: s.optional(s.string()),
      localGatewayRouteTableId: s.optional(s.string()),
      localGatewayRouteTableArn: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      state: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        localGatewayRouteTableVirtualInterfaceGroupAssociationId:
          "LocalGatewayRouteTableVirtualInterfaceGroupAssociationId",
        localGatewayVirtualInterfaceGroupId: "LocalGatewayVirtualInterfaceGroupId",
        localGatewayId: "LocalGatewayId",
        localGatewayRouteTableId: "LocalGatewayRouteTableId",
        localGatewayRouteTableArn: "LocalGatewayRouteTableArn",
        ownerId: "OwnerId",
        state: "State",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
