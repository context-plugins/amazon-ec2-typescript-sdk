import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the resource. */
export const StateTransitGatewayRouteTablePropagation = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type StateTransitGatewayRouteTablePropagation =
  | (typeof StateTransitGatewayRouteTablePropagation)[keyof typeof StateTransitGatewayRouteTablePropagation]
  | (string & {});

export const stateTransitGatewayRouteTablePropagationSchema: EnumSchema<StateTransitGatewayRouteTablePropagation> =
  s.enumOf<StateTransitGatewayRouteTablePropagation>(StateTransitGatewayRouteTablePropagation);
