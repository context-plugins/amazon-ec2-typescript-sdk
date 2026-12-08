import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  egressOnlyInternetGatewaySchema,
  type EgressOnlyInternetGateway,
} from "./egress-only-internet-gateway.js";

export type CreateEgressOnlyInternetGatewayResult = {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  egressOnlyInternetGateway?: EgressOnlyInternetGateway;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEgressOnlyInternetGatewayResultSchema: Schema<CreateEgressOnlyInternetGatewayResult> =
  s.object<CreateEgressOnlyInternetGatewayResult>(
    {
      clientToken: s.optional(s.string()),
      egressOnlyInternetGateway: s.optional(s.lazy(() => egressOnlyInternetGatewaySchema)),
      _keysMap: {
        clientToken: "ClientToken",
        egressOnlyInternetGateway: "EgressOnlyInternetGateway",
      },
    },
    { additionalProperties: s.json() },
  );
