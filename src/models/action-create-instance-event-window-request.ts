import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceEventWindowTimeRangeRequestSchema,
  type InstanceEventWindowTimeRangeRequest,
} from "./instance-event-window-time-range-request.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateInstanceEventWindowRequest = {
  /** @default "CreateInstanceEventWindow" */
  action?: "CreateInstanceEventWindow";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The name of the event window. */
  name?: string;
  /**
   * The time range for the event window. If you specify a time range, you can't specify a cron
   * expression.
   */
  timeRanges?: InstanceEventWindowTimeRangeRequest[];
  /**
   * The cron expression for the event window, for example, * 0-4,20-23 * * 1,5. If you specify a
   * cron expression, you can't specify a time range. Constraints: Only hour and day of the week
   * values are supported. For day of the week values, you can specify either integers 0 through 6,
   * or alternative single values SUN through SAT. The minute, month, and year must be specified by
   * *. The hour value must be one or a multiple range, for example, 0-4 or 0-4,20-23. Each hour
   * range must be >= 2 hours, for example, 0-2 or 20-23. The event window must be >= 4 hours. The
   * combined total time ranges in the event
   */
  cronExpression?: string;
  /** The tags to apply to the event window. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateInstanceEventWindowRequestSchema: Schema<ActionCreateInstanceEventWindowRequest> =
  s.object<ActionCreateInstanceEventWindowRequest>(
    {
      action: s.defaulted(s.literal("CreateInstanceEventWindow"), "CreateInstanceEventWindow"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      name: s.optional(s.string()),
      timeRanges: s.optional(s.array(s.lazy(() => instanceEventWindowTimeRangeRequestSchema))),
      cronExpression: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        name: "Name",
        timeRanges: "TimeRanges",
        cronExpression: "CronExpression",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
