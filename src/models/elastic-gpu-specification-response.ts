import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElasticGpuSpecificationResponse = {
  /** Deprecated. Amazon Elastic Graphics reached end of life on January 8, 2024. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticGpuSpecificationResponseSchema: Schema<ElasticGpuSpecificationResponse> =
  s.object<ElasticGpuSpecificationResponse>(
    {
      type: s.optional(s.string()),
      _keysMap: {
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
