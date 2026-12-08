import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localGatewayRouteTableVpcAssociationSchema,
  type LocalGatewayRouteTableVpcAssociation,
} from "./local-gateway-route-table-vpc-association.js";

export type CreateLocalGatewayRouteTableVpcAssociationResult = {
  localGatewayRouteTableVpcAssociation?: LocalGatewayRouteTableVpcAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLocalGatewayRouteTableVpcAssociationResultSchema: Schema<CreateLocalGatewayRouteTableVpcAssociationResult> =
  s.object<CreateLocalGatewayRouteTableVpcAssociationResult>(
    {
      localGatewayRouteTableVpcAssociation: s.optional(
        s.lazy(() => localGatewayRouteTableVpcAssociationSchema),
      ),
      _keysMap: {
        localGatewayRouteTableVpcAssociation: "LocalGatewayRouteTableVpcAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
