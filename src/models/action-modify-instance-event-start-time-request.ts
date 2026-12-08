import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyInstanceEventStartTimeRequest = {
  /** @default "ModifyInstanceEventStartTime" */
  action?: "ModifyInstanceEventStartTime";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the instance with the scheduled event. */
  instanceId: string;
  /** The ID of the event whose date and time you are modifying. */
  instanceEventId: string;
  /** The new date and time when the event will take place. */
  notBefore: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstanceEventStartTimeRequestSchema: Schema<ActionModifyInstanceEventStartTimeRequest> =
  s.object<ActionModifyInstanceEventStartTimeRequest>(
    {
      action: s.defaulted(s.literal("ModifyInstanceEventStartTime"), "ModifyInstanceEventStartTime"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      instanceEventId: s.string(),
      notBefore: s.dateTime(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceId: "InstanceId",
        instanceEventId: "InstanceEventId",
        notBefore: "NotBefore",
      },
    },
    { additionalProperties: s.json() },
  );
