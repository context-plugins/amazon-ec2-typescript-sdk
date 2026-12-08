import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteFleetsRequest = {
  /** @default "DeleteFleets" */
  action?: "DeleteFleets";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The IDs of the EC2 Fleets. Constraints: In a single request, you can specify up to 25 instant
   * fleet IDs and up to 100 maintain or request fleet IDs.
   */
  fleetIds: string[];
  /**
   * Indicates whether to terminate the associated instances when the EC2 Fleet is deleted. The
   * default is to terminate the instances. To let the instances continue to run after the EC2 Fleet
   * is deleted, specify no-terminate-instances. Supported only for fleets of type maintain and
   * request. For instant fleets, you cannot specify NoTerminateInstances. A deleted instant fleet
   * with running instances is not supported.
   */
  terminateInstances: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteFleetsRequestSchema: Schema<ActionDeleteFleetsRequest> =
  s.object<ActionDeleteFleetsRequest>(
    {
      action: s.defaulted(s.literal("DeleteFleets"), "DeleteFleets"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      fleetIds: s.array(s.string()),
      terminateInstances: s.boolean(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        fleetIds: "FleetIds",
        terminateInstances: "TerminateInstances",
      },
    },
    { additionalProperties: s.json() },
  );
