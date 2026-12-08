import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeInstanceSchema, type ResourceTypeInstance } from "./resource-type-instance.js";

export type TagFieldSpecificationResponse = {
  /**
   * The resource type for the tag keys associated with the Flow Logs Amazon EC2 Tags feature fields
   * in your custom log format.
   */
  resourceType?: ResourceTypeInstance;
  /**
   * The tag keys on your tagged resources to be displayed by the Flow Logs Amazon EC2 Tags feature
   * fields in your custom log format.
   */
  tagKeys?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagFieldSpecificationResponseSchema: Schema<TagFieldSpecificationResponse> =
  s.object<TagFieldSpecificationResponse>(
    {
      resourceType: s.optional(s.lazy(() => resourceTypeInstanceSchema)),
      tagKeys: s.optional(s.array(s.string())),
      _keysMap: {
        resourceType: "ResourceType",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
