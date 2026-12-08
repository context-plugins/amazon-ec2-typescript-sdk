import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPolicyTableEntrySchema,
  type TransitGatewayPolicyTableEntry,
} from "./transit-gateway-policy-table-entry.js";

export type GetTransitGatewayPolicyTableEntriesResult = {
  /** The entries for the transit gateway policy table. */
  transitGatewayPolicyTableEntries?: TransitGatewayPolicyTableEntry[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayPolicyTableEntriesResultSchema: Schema<GetTransitGatewayPolicyTableEntriesResult> =
  s.object<GetTransitGatewayPolicyTableEntriesResult>(
    {
      transitGatewayPolicyTableEntries: s.optional(
        s.array(s.lazy(() => transitGatewayPolicyTableEntrySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayPolicyTableEntries: "TransitGatewayPolicyTableEntries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
