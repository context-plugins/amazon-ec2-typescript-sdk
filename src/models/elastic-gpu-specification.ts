import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElasticGpuSpecification = {
  /** The type of Elastic Graphics accelerator. */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticGpuSpecificationSchema: Schema<ElasticGpuSpecification> =
  s.object<ElasticGpuSpecification>(
    {
      type: s.string(),
      _keysMap: {
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
