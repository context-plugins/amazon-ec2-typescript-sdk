import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transitGatewaySchema, type TransitGateway } from "./transit-gateway.js";

export type CreateTransitGatewayResult = {
  transitGateway?: TransitGateway;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayResultSchema: Schema<CreateTransitGatewayResult> =
  s.object<CreateTransitGatewayResult>(
    {
      transitGateway: s.optional(s.lazy(() => transitGatewaySchema)),
      _keysMap: {
        transitGateway: "TransitGateway",
      },
    },
    { additionalProperties: s.json() },
  );
