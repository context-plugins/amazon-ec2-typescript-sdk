import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeLaunchTemplateTagSpecificationSchema,
  type ResourceTypeLaunchTemplateTagSpecification,
} from "./resource-type-launch-template-tag-specification.js";
import { tagSchema, type Tag } from "./tag.js";

export type LaunchTemplateTagSpecification = {
  /** The type of resource to tag. */
  resourceType?: ResourceTypeLaunchTemplateTagSpecification;
  /** The tags for the resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateTagSpecificationSchema: Schema<LaunchTemplateTagSpecification> =
  s.object<LaunchTemplateTagSpecification>(
    {
      resourceType: s.optional(s.lazy(() => resourceTypeLaunchTemplateTagSpecificationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        resourceType: "ResourceType",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
