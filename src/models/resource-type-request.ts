import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeOptionSchema, type ResourceTypeOption } from "./resource-type-option.js";
import {
  resourceTypeResourceTypeRequestSchema,
  type ResourceTypeResourceTypeRequest,
} from "./resource-type-resource-type-request.js";

export type ResourceTypeRequest = {
  /** The resource type. */
  resourceType?: ResourceTypeResourceTypeRequest;
  /**
   * The options that affect the scope of the response. Valid only when ResourceType is ec2:Instance
   * or ec2:LaunchTemplate.
   */
  resourceTypeOptions?: ResourceTypeOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTypeRequestSchema: Schema<ResourceTypeRequest> = s.object<ResourceTypeRequest>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeResourceTypeRequestSchema)),
    resourceTypeOptions: s.optional(s.array(s.lazy(() => resourceTypeOptionSchema))),
    _keysMap: {
      resourceType: "ResourceType",
      resourceTypeOptions: "ResourceTypeOptions",
    },
  },
  { additionalProperties: s.json() },
);
