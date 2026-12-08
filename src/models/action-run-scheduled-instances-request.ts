import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledInstancesLaunchSpecificationSchema,
  type ScheduledInstancesLaunchSpecification,
} from "./scheduled-instances-launch-specification.js";

export type ActionRunScheduledInstancesRequest = {
  /** @default "RunScheduledInstances" */
  action?: "RunScheduledInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier that ensures the idempotency of the request. For more
   * information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The number of instances. Default: 1 */
  instanceCount?: number;
  launchSpecification: ScheduledInstancesLaunchSpecification;
  /** The Scheduled Instance ID. */
  scheduledInstanceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRunScheduledInstancesRequestSchema: Schema<ActionRunScheduledInstancesRequest> =
  s.object<ActionRunScheduledInstancesRequest>(
    {
      action: s.defaulted(s.literal("RunScheduledInstances"), "RunScheduledInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      instanceCount: s.optional(s.int()),
      launchSpecification: scheduledInstancesLaunchSpecificationSchema,
      scheduledInstanceId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        instanceCount: "InstanceCount",
        launchSpecification: "LaunchSpecification",
        scheduledInstanceId: "ScheduledInstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
