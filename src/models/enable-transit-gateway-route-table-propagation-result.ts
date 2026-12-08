import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPropagationSchema,
  type TransitGatewayPropagation,
} from "./transit-gateway-propagation.js";

export type EnableTransitGatewayRouteTablePropagationResult = {
  propagation?: TransitGatewayPropagation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableTransitGatewayRouteTablePropagationResultSchema: Schema<EnableTransitGatewayRouteTablePropagationResult> =
  s.object<EnableTransitGatewayRouteTablePropagationResult>(
    {
      propagation: s.optional(s.lazy(() => transitGatewayPropagationSchema)),
      _keysMap: {
        propagation: "Propagation",
      },
    },
    { additionalProperties: s.json() },
  );
