import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { secondaryNetworkSchema, type SecondaryNetwork } from "./secondary-network.js";

export type DescribeSecondaryNetworksResult = {
  /** Information about the secondary networks. */
  secondaryNetworks?: SecondaryNetwork[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecondaryNetworksResultSchema: Schema<DescribeSecondaryNetworksResult> =
  s.object<DescribeSecondaryNetworksResult>(
    {
      secondaryNetworks: s.optional(s.array(s.lazy(() => secondaryNetworkSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        secondaryNetworks: "SecondaryNetworks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
