import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTagNotificationAttributeSchema,
  type InstanceTagNotificationAttribute,
} from "./instance-tag-notification-attribute.js";

export type RegisterInstanceEventNotificationAttributesResult = {
  instanceTagAttribute?: InstanceTagNotificationAttribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerInstanceEventNotificationAttributesResultSchema: Schema<RegisterInstanceEventNotificationAttributesResult> =
  s.object<RegisterInstanceEventNotificationAttributesResult>(
    {
      instanceTagAttribute: s.optional(s.lazy(() => instanceTagNotificationAttributeSchema)),
      _keysMap: {
        instanceTagAttribute: "InstanceTagAttribute",
      },
    },
    { additionalProperties: s.json() },
  );
