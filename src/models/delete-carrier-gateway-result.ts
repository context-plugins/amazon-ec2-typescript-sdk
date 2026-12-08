import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { carrierGatewaySchema, type CarrierGateway } from "./carrier-gateway.js";

export type DeleteCarrierGatewayResult = {
  carrierGateway?: CarrierGateway;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCarrierGatewayResultSchema: Schema<DeleteCarrierGatewayResult> =
  s.object<DeleteCarrierGatewayResult>(
    {
      carrierGateway: s.optional(s.lazy(() => carrierGatewaySchema)),
      _keysMap: {
        carrierGateway: "CarrierGateway",
      },
    },
    { additionalProperties: s.json() },
  );
