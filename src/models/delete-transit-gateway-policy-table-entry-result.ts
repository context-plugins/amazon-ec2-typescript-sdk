import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPolicyTableEntrySchema,
  type TransitGatewayPolicyTableEntry,
} from "./transit-gateway-policy-table-entry.js";

export type DeleteTransitGatewayPolicyTableEntryResult = {
  transitGatewayPolicyTableEntry?: TransitGatewayPolicyTableEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransitGatewayPolicyTableEntryResultSchema: Schema<DeleteTransitGatewayPolicyTableEntryResult> =
  s.object<DeleteTransitGatewayPolicyTableEntryResult>(
    {
      transitGatewayPolicyTableEntry: s.optional(s.lazy(() => transitGatewayPolicyTableEntrySchema)),
      _keysMap: {
        transitGatewayPolicyTableEntry: "TransitGatewayPolicyTableEntry",
      },
    },
    { additionalProperties: s.json() },
  );
