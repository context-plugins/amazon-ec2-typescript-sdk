import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TerminateInstancesRequest = {
  /**
   * The IDs of the instances. Constraints: Up to 1000 instance IDs. We recommend breaking up this
   * request into smaller batches.
   */
  instanceIds: string[];
  /**
   * Forces the instances to terminate. The instance will first attempt a graceful shutdown, which
   * includes flushing file system caches and metadata. If the graceful shutdown fails to complete
   * within the timeout period, the instance shuts down forcibly without flushing the file system
   * caches and metadata.
   */
  force?: boolean;
  /**
   * Specifies whether to bypass the graceful OS shutdown process when the instance is terminated.
   * Default: false
   */
  skipOsShutdown?: boolean;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateInstancesRequestSchema: Schema<TerminateInstancesRequest> =
  s.object<TerminateInstancesRequest>(
    {
      instanceIds: s.array(s.string()),
      force: s.optional(s.boolean()),
      skipOsShutdown: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        instanceIds: "InstanceIds",
        force: "Force",
        skipOsShutdown: "SkipOsShutdown",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
