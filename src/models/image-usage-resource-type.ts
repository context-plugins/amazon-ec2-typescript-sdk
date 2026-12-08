import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageUsageResourceTypeOptionSchema,
  type ImageUsageResourceTypeOption,
} from "./image-usage-resource-type-option.js";

export type ImageUsageResourceType = {
  /** The resource type. Valid values: ec2:Instance | ec2:LaunchTemplate */
  resourceType?: string;
  /**
   * The options that affect the scope of the report. Valid only when ResourceType is
   * ec2:LaunchTemplate.
   */
  resourceTypeOptions?: ImageUsageResourceTypeOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageUsageResourceTypeSchema: Schema<ImageUsageResourceType> = s.object<ImageUsageResourceType>(
  {
    resourceType: s.optional(s.string()),
    resourceTypeOptions: s.optional(s.array(s.lazy(() => imageUsageResourceTypeOptionSchema))),
    _keysMap: {
      resourceType: "ResourceType",
      resourceTypeOptions: "ResourceTypeOptions",
    },
  },
  { additionalProperties: s.json() },
);
