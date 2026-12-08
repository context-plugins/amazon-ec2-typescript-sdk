import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversionTaskAmazonElasticComputeCloudOperationsApiSchema,
  type ConversionTaskAmazonElasticComputeCloudOperationsApi,
} from "./conversion-task-amazon-elastic-compute-cloud-operations-api.js";

export type DescribeConversionTasksResult = {
  /** Information about the conversion tasks. */
  conversionTasks?: ConversionTaskAmazonElasticComputeCloudOperationsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConversionTasksResultSchema: Schema<DescribeConversionTasksResult> =
  s.object<DescribeConversionTasksResult>(
    {
      conversionTasks: s.optional(
        s.array(s.lazy(() => conversionTaskAmazonElasticComputeCloudOperationsApiSchema)),
      ),
      _keysMap: {
        conversionTasks: "ConversionTasks",
      },
    },
    { additionalProperties: s.json() },
  );
