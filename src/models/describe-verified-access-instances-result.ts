import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessInstanceSchema, type VerifiedAccessInstance } from "./verified-access-instance.js";

export type DescribeVerifiedAccessInstancesResult = {
  /** Details about the Verified Access instances. */
  verifiedAccessInstances?: VerifiedAccessInstance[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVerifiedAccessInstancesResultSchema: Schema<DescribeVerifiedAccessInstancesResult> =
  s.object<DescribeVerifiedAccessInstancesResult>(
    {
      verifiedAccessInstances: s.optional(s.array(s.lazy(() => verifiedAccessInstanceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        verifiedAccessInstances: "VerifiedAccessInstances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
