import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableVgwRoutePropagationRequest = {
  /** The ID of the virtual private gateway. */
  gatewayId: string;
  /** The ID of the route table. */
  routeTableId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableVgwRoutePropagationRequestSchema: Schema<DisableVgwRoutePropagationRequest> =
  s.object<DisableVgwRoutePropagationRequest>(
    {
      gatewayId: s.string(),
      routeTableId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        gatewayId: "GatewayId",
        routeTableId: "RouteTableId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
