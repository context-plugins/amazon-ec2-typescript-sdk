import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { secondarySubnetSchema, type SecondarySubnet } from "./secondary-subnet.js";

export type DescribeSecondarySubnetsResult = {
  /** Information about the secondary subnets. */
  secondarySubnets?: SecondarySubnet[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecondarySubnetsResultSchema: Schema<DescribeSecondarySubnetsResult> =
  s.object<DescribeSecondarySubnetsResult>(
    {
      secondarySubnets: s.optional(s.array(s.lazy(() => secondarySubnetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        secondarySubnets: "SecondarySubnets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
