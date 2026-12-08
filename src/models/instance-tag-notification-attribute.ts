import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceTagNotificationAttribute = {
  /** The registered tag keys. */
  instanceTagKeys?: string[];
  /**
   * Indicates wheter all tag keys in the current Region are registered to appear in scheduled event
   * notifications. true indicates that all tag keys in the current Region are registered.
   */
  includeAllTagsOfInstance?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTagNotificationAttributeSchema: Schema<InstanceTagNotificationAttribute> =
  s.object<InstanceTagNotificationAttribute>(
    {
      instanceTagKeys: s.optional(s.array(s.string())),
      includeAllTagsOfInstance: s.optional(s.boolean()),
      _keysMap: {
        instanceTagKeys: "InstanceTagKeys",
        includeAllTagsOfInstance: "IncludeAllTagsOfInstance",
      },
    },
    { additionalProperties: s.json() },
  );
