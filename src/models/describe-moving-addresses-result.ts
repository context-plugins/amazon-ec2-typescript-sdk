import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { movingAddressStatusSchema, type MovingAddressStatus } from "./moving-address-status.js";

export type DescribeMovingAddressesResult = {
  /** The status for each Elastic IP address. */
  movingAddressStatuses?: MovingAddressStatus[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMovingAddressesResultSchema: Schema<DescribeMovingAddressesResult> =
  s.object<DescribeMovingAddressesResult>(
    {
      movingAddressStatuses: s.optional(s.array(s.lazy(() => movingAddressStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        movingAddressStatuses: "MovingAddressStatuses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
