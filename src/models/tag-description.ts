import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeAmazonElasticComputeCloudTagApiSchema,
  type ResourceTypeAmazonElasticComputeCloudTagApi,
} from "./resource-type-amazon-elastic-compute-cloud-tag-api.js";

export type TagDescription = {
  /** The tag key. */
  key?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The resource type. */
  resourceType?: ResourceTypeAmazonElasticComputeCloudTagApi;
  /** The tag value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagDescriptionSchema: Schema<TagDescription> = s.object<TagDescription>(
  {
    key: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeAmazonElasticComputeCloudTagApiSchema)),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      resourceId: "ResourceId",
      resourceType: "ResourceType",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
