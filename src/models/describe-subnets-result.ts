import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetSchema, type Subnet } from "./subnet.js";

export type DescribeSubnetsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the subnets. */
  subnets?: Subnet[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSubnetsResultSchema: Schema<DescribeSubnetsResult> = s.object<DescribeSubnetsResult>(
  {
    nextToken: s.optional(s.string()),
    subnets: s.optional(s.array(s.lazy(() => subnetSchema))),
    _keysMap: {
      nextToken: "NextToken",
      subnets: "Subnets",
    },
  },
  { additionalProperties: s.json() },
);
