import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteCarrierGatewayRequest = {
  /** @default "DeleteCarrierGateway" */
  action?: "DeleteCarrierGateway";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the carrier gateway. */
  carrierGatewayId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteCarrierGatewayRequestSchema: Schema<ActionDeleteCarrierGatewayRequest> =
  s.object<ActionDeleteCarrierGatewayRequest>(
    {
      action: s.defaulted(s.literal("DeleteCarrierGateway"), "DeleteCarrierGateway"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      carrierGatewayId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        carrierGatewayId: "CarrierGatewayId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
