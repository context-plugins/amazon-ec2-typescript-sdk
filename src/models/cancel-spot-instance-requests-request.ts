import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelSpotInstanceRequestsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the Spot Instance requests. */
  spotInstanceRequestIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSpotInstanceRequestsRequestSchema: Schema<CancelSpotInstanceRequestsRequest> =
  s.object<CancelSpotInstanceRequestsRequest>(
    {
      dryRun: s.optional(s.boolean()),
      spotInstanceRequestIds: s.array(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        spotInstanceRequestIds: "SpotInstanceRequestIds",
      },
    },
    { additionalProperties: s.json() },
  );
