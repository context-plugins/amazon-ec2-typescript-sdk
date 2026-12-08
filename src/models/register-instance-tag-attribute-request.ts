import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterInstanceTagAttributeRequest = {
  /**
   * Indicates whether to register all tag keys in the current Region. Specify true to register all
   * tag keys.
   */
  includeAllTagsOfInstance?: boolean;
  /** The tag keys to register. */
  instanceTagKeys?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerInstanceTagAttributeRequestSchema: Schema<RegisterInstanceTagAttributeRequest> =
  s.object<RegisterInstanceTagAttributeRequest>(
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
