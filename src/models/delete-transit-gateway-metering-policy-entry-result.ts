import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMeteringPolicyEntrySchema,
  type TransitGatewayMeteringPolicyEntry,
} from "./transit-gateway-metering-policy-entry.js";

export type DeleteTransitGatewayMeteringPolicyEntryResult = {
  transitGatewayMeteringPolicyEntry?: TransitGatewayMeteringPolicyEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransitGatewayMeteringPolicyEntryResultSchema: Schema<DeleteTransitGatewayMeteringPolicyEntryResult> =
  s.object<DeleteTransitGatewayMeteringPolicyEntryResult>(
    {
      transitGatewayMeteringPolicyEntry: s.optional(s.lazy(() => transitGatewayMeteringPolicyEntrySchema)),
      _keysMap: {
        transitGatewayMeteringPolicyEntry: "TransitGatewayMeteringPolicyEntry",
      },
    },
    { additionalProperties: s.json() },
  );
