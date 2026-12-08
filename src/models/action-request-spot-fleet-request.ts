import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  spotFleetRequestConfigDataSchema,
  type SpotFleetRequestConfigData,
} from "./spot-fleet-request-config-data.js";

export type ActionRequestSpotFleetRequest = {
  /** @default "RequestSpotFleet" */
  action?: "RequestSpotFleet";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  spotFleetRequestConfig: SpotFleetRequestConfigData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRequestSpotFleetRequestSchema: Schema<ActionRequestSpotFleetRequest> =
  s.object<ActionRequestSpotFleetRequest>(
    {
      action: s.defaulted(s.literal("RequestSpotFleet"), "RequestSpotFleet"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      spotFleetRequestConfig: spotFleetRequestConfigDataSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        spotFleetRequestConfig: "SpotFleetRequestConfig",
      },
    },
    { additionalProperties: s.json() },
  );
