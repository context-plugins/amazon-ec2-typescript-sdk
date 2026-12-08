import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataResponseSchema, type DataResponse } from "./data-response.js";

export type GetAwsNetworkPerformanceDataResult = {
  /** The list of data responses. */
  dataResponses?: DataResponse[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAwsNetworkPerformanceDataResultSchema: Schema<GetAwsNetworkPerformanceDataResult> =
  s.object<GetAwsNetworkPerformanceDataResult>(
    {
      dataResponses: s.optional(s.array(s.lazy(() => dataResponseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        dataResponses: "DataResponses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
