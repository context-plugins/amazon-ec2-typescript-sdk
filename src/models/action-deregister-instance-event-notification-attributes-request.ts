import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deregisterInstanceTagAttributeRequestSchema,
  type DeregisterInstanceTagAttributeRequest,
} from "./deregister-instance-tag-attribute-request.js";

export type ActionDeregisterInstanceEventNotificationAttributesRequest = {
  /** @default "DeregisterInstanceEventNotificationAttributes" */
  action?: "DeregisterInstanceEventNotificationAttributes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  instanceTagAttribute: DeregisterInstanceTagAttributeRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeregisterInstanceEventNotificationAttributesRequestSchema: Schema<ActionDeregisterInstanceEventNotificationAttributesRequest> =
  s.object<ActionDeregisterInstanceEventNotificationAttributesRequest>(
    {
      action: s.defaulted(
        s.literal("DeregisterInstanceEventNotificationAttributes"),
        "DeregisterInstanceEventNotificationAttributes",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceTagAttribute: deregisterInstanceTagAttributeRequestSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceTagAttribute: "InstanceTagAttribute",
      },
    },
    { additionalProperties: s.json() },
  );
