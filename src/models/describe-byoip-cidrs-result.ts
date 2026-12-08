import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byoipCidrSchema, type ByoipCidr } from "./byoip-cidr.js";

export type DescribeByoipCidrsResult = {
  /** Information about your address ranges. */
  byoipCidrs?: ByoipCidr[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeByoipCidrsResultSchema: Schema<DescribeByoipCidrsResult> =
  s.object<DescribeByoipCidrsResult>(
    {
      byoipCidrs: s.optional(s.array(s.lazy(() => byoipCidrSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        byoipCidrs: "ByoipCidrs",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
