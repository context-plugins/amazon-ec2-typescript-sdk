import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outpostLagSchema, type OutpostLag } from "./outpost-lag.js";

export type DescribeOutpostLagsResult = {
  /** The Outpost LAGs. */
  outpostLags?: OutpostLag[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOutpostLagsResultSchema: Schema<DescribeOutpostLagsResult> =
  s.object<DescribeOutpostLagsResult>(
    {
      outpostLags: s.optional(s.array(s.lazy(() => outpostLagSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        outpostLags: "OutpostLags",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
