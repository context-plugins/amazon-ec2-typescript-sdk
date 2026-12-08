import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registerInstanceTagAttributeRequestSchema,
  type RegisterInstanceTagAttributeRequest,
} from "./register-instance-tag-attribute-request.js";

export type ActionRegisterInstanceEventNotificationAttributesRequest = {
  /** @default "RegisterInstanceEventNotificationAttributes" */
  action?: "RegisterInstanceEventNotificationAttributes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  instanceTagAttribute: RegisterInstanceTagAttributeRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRegisterInstanceEventNotificationAttributesRequestSchema: Schema<ActionRegisterInstanceEventNotificationAttributesRequest> =
  s.object<ActionRegisterInstanceEventNotificationAttributesRequest>(
    {
      action: s.defaulted(
        s.literal("RegisterInstanceEventNotificationAttributes"),
        "RegisterInstanceEventNotificationAttributes",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceTagAttribute: registerInstanceTagAttributeRequestSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceTagAttribute: "InstanceTagAttribute",
      },
    },
    { additionalProperties: s.json() },
  );
