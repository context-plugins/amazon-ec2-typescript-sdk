import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPolicyTableSchema,
  type TransitGatewayPolicyTable,
} from "./transit-gateway-policy-table.js";

export type DeleteTransitGatewayPolicyTableResult = {
  transitGatewayPolicyTable?: TransitGatewayPolicyTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransitGatewayPolicyTableResultSchema: Schema<DeleteTransitGatewayPolicyTableResult> =
  s.object<DeleteTransitGatewayPolicyTableResult>(
    {
      transitGatewayPolicyTable: s.optional(s.lazy(() => transitGatewayPolicyTableSchema)),
      _keysMap: {
        transitGatewayPolicyTable: "TransitGatewayPolicyTable",
      },
    },
    { additionalProperties: s.json() },
  );
