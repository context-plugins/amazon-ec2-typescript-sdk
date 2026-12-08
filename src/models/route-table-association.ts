import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routeTableAssociationStateSchema,
  type RouteTableAssociationState,
} from "./route-table-association-state.js";

export type RouteTableAssociation = {
  /** Indicates whether this is the main route table. */
  main?: boolean;
  /** The ID of the association. */
  routeTableAssociationId?: string;
  /** The ID of the route table. */
  routeTableId?: string;
  /** The ID of the subnet. A subnet ID is not returned for an implicit association. */
  subnetId?: string;
  /** The ID of the internet gateway or virtual private gateway. */
  gatewayId?: string;
  /**
   * The ID of a public IPv4 pool. A public IPv4 pool is a pool of IPv4 addresses that you've
   * brought to Amazon Web Services with BYOIP.
   */
  publicIpv4Pool?: string;
  associationState?: RouteTableAssociationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeTableAssociationSchema: Schema<RouteTableAssociation> = s.object<RouteTableAssociation>(
  {
    main: s.optional(s.boolean()),
    routeTableAssociationId: s.optional(s.string()),
    routeTableId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    gatewayId: s.optional(s.string()),
    publicIpv4Pool: s.optional(s.string()),
    associationState: s.optional(s.lazy(() => routeTableAssociationStateSchema)),
    _keysMap: {
      main: "Main",
      routeTableAssociationId: "RouteTableAssociationId",
      routeTableId: "RouteTableId",
      subnetId: "SubnetId",
      gatewayId: "GatewayId",
      publicIpv4Pool: "PublicIpv4Pool",
      associationState: "AssociationState",
    },
  },
  { additionalProperties: s.json() },
);
