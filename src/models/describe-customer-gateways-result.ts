import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customerGatewaySchema, type CustomerGateway } from "./customer-gateway.js";

export type DescribeCustomerGatewaysResult = {
  /** Information about one or more customer gateways. */
  customerGateways?: CustomerGateway[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCustomerGatewaysResultSchema: Schema<DescribeCustomerGatewaysResult> =
  s.object<DescribeCustomerGatewaysResult>(
    {
      customerGateways: s.optional(s.array(s.lazy(() => customerGatewaySchema))),
      _keysMap: {
        customerGateways: "CustomerGateways",
      },
    },
    { additionalProperties: s.json() },
  );
