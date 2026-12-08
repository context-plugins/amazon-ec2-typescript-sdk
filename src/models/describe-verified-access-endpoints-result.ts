import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessEndpointSchema, type VerifiedAccessEndpoint } from "./verified-access-endpoint.js";

export type DescribeVerifiedAccessEndpointsResult = {
  /** Details about the Verified Access endpoints. */
  verifiedAccessEndpoints?: VerifiedAccessEndpoint[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVerifiedAccessEndpointsResultSchema: Schema<DescribeVerifiedAccessEndpointsResult> =
  s.object<DescribeVerifiedAccessEndpointsResult>(
    {
      verifiedAccessEndpoints: s.optional(s.array(s.lazy(() => verifiedAccessEndpointSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        verifiedAccessEndpoints: "VerifiedAccessEndpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
