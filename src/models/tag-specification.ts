import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagSpecification = {
  /** The type of resource to tag on creation. */
  resourceType?: ResourceType;
  /** The tags to apply to the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSpecificationSchema: Schema<TagSpecification> = s.object<TagSpecification>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      resourceType: "ResourceType",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
