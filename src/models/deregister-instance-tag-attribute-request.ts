import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterInstanceTagAttributeRequest = {
  /**
   * Indicates whether to deregister all tag keys in the current Region. Specify false to deregister
   * all tag keys.
   */
  includeAllTagsOfInstance?: boolean;
  /** Information about the tag keys to deregister. */
  instanceTagKeys?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterInstanceTagAttributeRequestSchema: Schema<DeregisterInstanceTagAttributeRequest> =
  s.object<DeregisterInstanceTagAttributeRequest>(
    {
      includeAllTagsOfInstance: s.optional(s.boolean()),
      instanceTagKeys: s.optional(s.array(s.string())),
      _keysMap: {
        includeAllTagsOfInstance: "IncludeAllTagsOfInstance",
        instanceTagKeys: "InstanceTagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
