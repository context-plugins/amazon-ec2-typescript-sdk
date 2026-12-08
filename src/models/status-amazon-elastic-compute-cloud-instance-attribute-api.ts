import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attachment state. */
export const StatusAmazonElasticComputeCloudInstanceAttributeApi = {
  Attaching: "attaching",
  Attached: "attached",
  Detaching: "detaching",
  Detached: "detached",
} as const;
export type StatusAmazonElasticComputeCloudInstanceAttributeApi =
  | (typeof StatusAmazonElasticComputeCloudInstanceAttributeApi)[keyof typeof StatusAmazonElasticComputeCloudInstanceAttributeApi]
  | (string & {});

export const statusAmazonElasticComputeCloudInstanceAttributeApiSchema: EnumSchema<StatusAmazonElasticComputeCloudInstanceAttributeApi> =
  s.enumOf<StatusAmazonElasticComputeCloudInstanceAttributeApi>(
    StatusAmazonElasticComputeCloudInstanceAttributeApi,
  );
