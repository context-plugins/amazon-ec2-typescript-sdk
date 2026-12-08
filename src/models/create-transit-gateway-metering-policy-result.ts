import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMeteringPolicySchema,
  type TransitGatewayMeteringPolicy,
} from "./transit-gateway-metering-policy.js";

export type CreateTransitGatewayMeteringPolicyResult = {
  transitGatewayMeteringPolicy?: TransitGatewayMeteringPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayMeteringPolicyResultSchema: Schema<CreateTransitGatewayMeteringPolicyResult> =
  s.object<CreateTransitGatewayMeteringPolicyResult>(
    {
      transitGatewayMeteringPolicy: s.optional(s.lazy(() => transitGatewayMeteringPolicySchema)),
      _keysMap: {
        transitGatewayMeteringPolicy: "TransitGatewayMeteringPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
