import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateTransitGatewayRouteTableSchema,
  type StateTransitGatewayRouteTable,
} from "./state-transit-gateway-route-table.js";
import { tagSchema, type Tag } from "./tag.js";

export type TransitGatewayRouteTable = {
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId?: string;
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The state of the transit gateway route table. */
  state?: StateTransitGatewayRouteTable;
  /** Indicates whether this is the default association route table for the transit gateway. */
  defaultAssociationRouteTable?: boolean;
  /** Indicates whether this is the default propagation route table for the transit gateway. */
  defaultPropagationRouteTable?: boolean;
  /** The creation time. */
  creationTime?: Date;
  /** Any tags assigned to the route table. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteTableSchema: Schema<TransitGatewayRouteTable> =
  s.object<TransitGatewayRouteTable>(
    {
      transitGatewayRouteTableId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateTransitGatewayRouteTableSchema)),
      defaultAssociationRouteTable: s.optional(s.boolean()),
      defaultPropagationRouteTable: s.optional(s.boolean()),
      creationTime: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        transitGatewayId: "TransitGatewayId",
        state: "State",
        defaultAssociationRouteTable: "DefaultAssociationRouteTable",
        defaultPropagationRouteTable: "DefaultPropagationRouteTable",
        creationTime: "CreationTime",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
