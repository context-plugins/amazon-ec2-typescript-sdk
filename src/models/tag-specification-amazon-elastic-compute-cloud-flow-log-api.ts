import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeTagSpecificationSchema,
  type ResourceTypeTagSpecification,
} from "./resource-type-tag-specification.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagSpecificationAmazonElasticComputeCloudFlowLogApi = {
  /** The type of resource to tag on creation. */
  resourceType?: ResourceTypeTagSpecification;
  /** The tags to apply to the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema: Schema<TagSpecificationAmazonElasticComputeCloudFlowLogApi> =
  s.object<TagSpecificationAmazonElasticComputeCloudFlowLogApi>(
    {
      resourceType: s.optional(s.lazy(() => resourceTypeTagSpecificationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        resourceType: "ResourceType",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
