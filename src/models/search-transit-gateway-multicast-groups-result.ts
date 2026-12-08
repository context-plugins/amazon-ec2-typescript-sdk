import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastGroupSchema,
  type TransitGatewayMulticastGroup,
} from "./transit-gateway-multicast-group.js";

export type SearchTransitGatewayMulticastGroupsResult = {
  /** Information about the transit gateway multicast group. */
  multicastGroups?: TransitGatewayMulticastGroup[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchTransitGatewayMulticastGroupsResultSchema: Schema<SearchTransitGatewayMulticastGroupsResult> =
  s.object<SearchTransitGatewayMulticastGroupsResult>(
    {
      multicastGroups: s.optional(s.array(s.lazy(() => transitGatewayMulticastGroupSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        multicastGroups: "MulticastGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
