import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageUsageResourceTypeOptionRequestSchema,
  type ImageUsageResourceTypeOptionRequest,
} from "./image-usage-resource-type-option-request.js";

export type ImageUsageResourceTypeRequest = {
  /** The resource type. Valid values: ec2:Instance | ec2:LaunchTemplate */
  resourceType?: string;
  /**
   * The options that affect the scope of the report. Valid only when ResourceType is
   * ec2:LaunchTemplate.
   */
  resourceTypeOptions?: ImageUsageResourceTypeOptionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageUsageResourceTypeRequestSchema: Schema<ImageUsageResourceTypeRequest> =
  s.object<ImageUsageResourceTypeRequest>(
    {
      resourceType: s.optional(s.string()),
      resourceTypeOptions: s.optional(s.array(s.lazy(() => imageUsageResourceTypeOptionRequestSchema))),
      _keysMap: {
        resourceType: "ResourceType",
        resourceTypeOptions: "ResourceTypeOptions",
      },
    },
    { additionalProperties: s.json() },
  );
