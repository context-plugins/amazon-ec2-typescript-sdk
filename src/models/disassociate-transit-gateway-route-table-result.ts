import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayAssociationSchema,
  type TransitGatewayAssociation,
} from "./transit-gateway-association.js";

export type DisassociateTransitGatewayRouteTableResult = {
  association?: TransitGatewayAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateTransitGatewayRouteTableResultSchema: Schema<DisassociateTransitGatewayRouteTableResult> =
  s.object<DisassociateTransitGatewayRouteTableResult>(
    {
      association: s.optional(s.lazy(() => transitGatewayAssociationSchema)),
      _keysMap: {
        association: "Association",
      },
    },
    { additionalProperties: s.json() },
  );
