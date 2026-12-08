import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionStopInstancesRequest = {
  /** @default "StopInstances" */
  action?: "StopInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the instances. */
  instanceIds: string[];
  /**
   * Hibernates the instance if the instance was enabled for hibernation at launch. If the instance
   * cannot hibernate successfully, a normal shutdown occurs. For more information, see Hibernate
   * your Amazon EC2 instance in the Amazon EC2 User Guide. Default: false
   */
  hibernate?: boolean;
  /**
   * Specifies whether to bypass the graceful OS shutdown process when the instance is stopped.
   * Bypassing the graceful OS shutdown might result in data loss or corruption (for example, memory
   * contents not flushed to disk or loss of in-flight IOs) or skipped shutdown scripts. Default:
   * false
   */
  skipOsShutdown?: boolean;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Forces the instance to stop. The instance will first attempt a graceful shutdown, which
   * includes flushing file system caches and metadata. If the graceful shutdown fails to complete
   * within the timeout period, the instance shuts down forcibly without flushing the file system
   * caches and metadata. After using this option, you must perform file system check and repair
   * procedures. This option is not recommended for Windows instances. For more information, see
   * Troubleshoot Amazon EC2 instance stop issues in the Amazon EC2 User Guide. Default: false
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionStopInstancesRequestSchema: Schema<ActionStopInstancesRequest> =
  s.object<ActionStopInstancesRequest>(
    {
      action: s.defaulted(s.literal("StopInstances"), "StopInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceIds: s.array(s.string()),
      hibernate: s.optional(s.boolean()),
      skipOsShutdown: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      force: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        hibernate: "Hibernate",
        skipOsShutdown: "SkipOsShutdown",
        dryRun: "DryRun",
        force: "Force",
      },
    },
    { additionalProperties: s.json() },
  );
