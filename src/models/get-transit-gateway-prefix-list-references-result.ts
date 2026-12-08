import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPrefixListReferenceSchema,
  type TransitGatewayPrefixListReference,
} from "./transit-gateway-prefix-list-reference.js";

export type GetTransitGatewayPrefixListReferencesResult = {
  /** Information about the prefix list references. */
  transitGatewayPrefixListReferences?: TransitGatewayPrefixListReference[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayPrefixListReferencesResultSchema: Schema<GetTransitGatewayPrefixListReferencesResult> =
  s.object<GetTransitGatewayPrefixListReferencesResult>(
    {
      transitGatewayPrefixListReferences: s.optional(
        s.array(s.lazy(() => transitGatewayPrefixListReferenceSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayPrefixListReferences: "TransitGatewayPrefixListReferences",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
