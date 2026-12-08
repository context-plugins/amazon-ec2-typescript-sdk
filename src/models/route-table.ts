import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propagatingVgwSchema, type PropagatingVgw } from "./propagating-vgw.js";
import { routeTableAssociationSchema, type RouteTableAssociation } from "./route-table-association.js";
import { routeSchema, type Route } from "./route.js";
import { tagSchema, type Tag } from "./tag.js";

export type RouteTable = {
  /** The associations between the route table and your subnets or gateways. */
  associations?: RouteTableAssociation[];
  /** Any virtual private gateway (VGW) propagating routes. */
  propagatingVgws?: PropagatingVgw[];
  /** The ID of the route table. */
  routeTableId?: string;
  /** The routes in the route table. */
  routes?: Route[];
  /** Any tags assigned to the route table. */
  tags?: Tag[];
  /** The ID of the VPC. */
  vpcId?: string;
  /** The ID of the Amazon Web Services account that owns the route table. */
  ownerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeTableSchema: Schema<RouteTable> = s.object<RouteTable>(
  {
    associations: s.optional(s.array(s.lazy(() => routeTableAssociationSchema))),
    propagatingVgws: s.optional(s.array(s.lazy(() => propagatingVgwSchema))),
    routeTableId: s.optional(s.string()),
    routes: s.optional(s.array(s.lazy(() => routeSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    vpcId: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    _keysMap: {
      associations: "Associations",
      propagatingVgws: "PropagatingVgws",
      routeTableId: "RouteTableId",
      routes: "Routes",
      tags: "Tags",
      vpcId: "VpcId",
      ownerId: "OwnerId",
    },
  },
  { additionalProperties: s.json() },
);
