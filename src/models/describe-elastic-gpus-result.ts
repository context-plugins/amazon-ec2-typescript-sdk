import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { elasticGpusSchema, type ElasticGpus } from "./elastic-gpus.js";

export type DescribeElasticGpusResult = {
  /** Information about the Elastic Graphics accelerators. */
  elasticGpuSet?: ElasticGpus[];
  /**
   * The total number of items to return. If the total number of items available is more than the
   * value specified in max-items then a Next-Token will be provided in the output that you can use
   * to resume pagination.
   */
  maxResults?: number;
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeElasticGpusResultSchema: Schema<DescribeElasticGpusResult> =
  s.object<DescribeElasticGpusResult>(
    {
      elasticGpuSet: s.optional(s.array(s.lazy(() => elasticGpusSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        elasticGpuSet: "ElasticGpuSet",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
