import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelSpotFleetRequestsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The IDs of the Spot Fleet requests. Constraint: You can specify up to 100 IDs in a single
   * request.
   */
  spotFleetRequestIds: string[];
  /**
   * Indicates whether to terminate the associated instances when the Spot Fleet request is
   * canceled. The default is to terminate the instances. To let the instances continue to run after
   * the Spot Fleet request is canceled, specify no-terminate-instances.
   */
  terminateInstances: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSpotFleetRequestsRequestSchema: Schema<CancelSpotFleetRequestsRequest> =
  s.object<CancelSpotFleetRequestsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      spotFleetRequestIds: s.array(s.string()),
      terminateInstances: s.boolean(),
      _keysMap: {
        dryRun: "DryRun",
        spotFleetRequestIds: "SpotFleetRequestIds",
        terminateInstances: "TerminateInstances",
      },
    },
    { additionalProperties: s.json() },
  );
