import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localGatewayRouteTableVirtualInterfaceGroupAssociationSchema,
  type LocalGatewayRouteTableVirtualInterfaceGroupAssociation,
} from "./local-gateway-route-table-virtual-interface-group-association.js";

export type DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult = {
  localGatewayRouteTableVirtualInterfaceGroupAssociation?: LocalGatewayRouteTableVirtualInterfaceGroupAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResultSchema: Schema<DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult> =
  s.object<DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationResult>(
    {
      localGatewayRouteTableVirtualInterfaceGroupAssociation: s.optional(
        s.lazy(() => localGatewayRouteTableVirtualInterfaceGroupAssociationSchema),
      ),
      _keysMap: {
        localGatewayRouteTableVirtualInterfaceGroupAssociation:
          "LocalGatewayRouteTableVirtualInterfaceGroupAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
