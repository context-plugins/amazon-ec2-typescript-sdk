import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMeteringPolicyEntrySchema,
  type TransitGatewayMeteringPolicyEntry,
} from "./transit-gateway-metering-policy-entry.js";

export type GetTransitGatewayMeteringPolicyEntriesResult = {
  /** Information about the transit gateway metering policy entries. */
  transitGatewayMeteringPolicyEntries?: TransitGatewayMeteringPolicyEntry[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayMeteringPolicyEntriesResultSchema: Schema<GetTransitGatewayMeteringPolicyEntriesResult> =
  s.object<GetTransitGatewayMeteringPolicyEntriesResult>(
    {
      transitGatewayMeteringPolicyEntries: s.optional(
        s.array(s.lazy(() => transitGatewayMeteringPolicyEntrySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayMeteringPolicyEntries: "TransitGatewayMeteringPolicyEntries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
