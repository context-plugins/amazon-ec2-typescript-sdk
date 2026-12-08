import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonCodeSchema, type ReasonCode } from "./reason-code.js";
import {
  statusWithoutInitializingSchema,
  type StatusWithoutInitializing,
} from "./status-without-initializing.js";

export type ActionReportInstanceStatusRequest = {
  /** @default "ReportInstanceStatus" */
  action?: "ReportInstanceStatus";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The instances. */
  instances: string[];
  /** The status of all instances listed. */
  status: StatusWithoutInitializing;
  /** The time at which the reported instance health state began. */
  startTime?: Date;
  /** The time at which the reported instance health state ended. */
  endTime?: Date;
  /**
   * The reason codes that describe the health state of your instance. instance-stuck-in-state: My
   * instance is stuck in a state. unresponsive: My instance is unresponsive.
   * not-accepting-credentials: My instance is not accepting my credentials. password-not-available:
   * A password is not available for my instance. performance-network: My instance is experiencing
   * performance problems that I believe are network related. performance-instance-store: My
   * instance is experiencing performance problems that I believe are related to the instance
   * stores. performance-ebs-volume: My instance is experiencing perfor
   */
  reasonCodes: ReasonCode[];
  /** Descriptive text about the health state of your instance. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionReportInstanceStatusRequestSchema: Schema<ActionReportInstanceStatusRequest> =
  s.object<ActionReportInstanceStatusRequest>(
    {
      action: s.defaulted(s.literal("ReportInstanceStatus"), "ReportInstanceStatus"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instances: s.array(s.string()),
      status: statusWithoutInitializingSchema,
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      reasonCodes: s.array(s.lazy(() => reasonCodeSchema)),
      description: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instances: "Instances",
        status: "Status",
        startTime: "StartTime",
        endTime: "EndTime",
        reasonCodes: "ReasonCodes",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
