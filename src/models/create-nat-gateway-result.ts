import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { natGatewaySchema, type NatGateway } from "./nat-gateway.js";

export type CreateNatGatewayResult = {
  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a
   * client token was provided in the request.
   */
  clientToken?: string;
  natGateway?: NatGateway;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNatGatewayResultSchema: Schema<CreateNatGatewayResult> = s.object<CreateNatGatewayResult>(
  {
    clientToken: s.optional(s.string()),
    natGateway: s.optional(s.lazy(() => natGatewaySchema)),
    _keysMap: {
      clientToken: "ClientToken",
      natGateway: "NatGateway",
    },
  },
  { additionalProperties: s.json() },
);
