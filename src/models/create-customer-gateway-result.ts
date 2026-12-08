import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customerGatewaySchema, type CustomerGateway } from "./customer-gateway.js";

export type CreateCustomerGatewayResult = {
  customerGateway?: CustomerGateway;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomerGatewayResultSchema: Schema<CreateCustomerGatewayResult> =
  s.object<CreateCustomerGatewayResult>(
    {
      customerGateway: s.optional(s.lazy(() => customerGatewaySchema)),
      _keysMap: {
        customerGateway: "CustomerGateway",
      },
    },
    { additionalProperties: s.json() },
  );
