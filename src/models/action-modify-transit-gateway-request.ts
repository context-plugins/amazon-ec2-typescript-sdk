import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyTransitGatewayOptionsSchema,
  type ModifyTransitGatewayOptions,
} from "./modify-transit-gateway-options.js";

export type ActionModifyTransitGatewayRequest = {
  /** @default "ModifyTransitGateway" */
  action?: "ModifyTransitGateway";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway. */
  transitGatewayId: string;
  /** The description for the transit gateway. */
  description?: string;
  options?: ModifyTransitGatewayOptions;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTransitGatewayRequestSchema: Schema<ActionModifyTransitGatewayRequest> =
  s.object<ActionModifyTransitGatewayRequest>(
    {
      action: s.defaulted(s.literal("ModifyTransitGateway"), "ModifyTransitGateway"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayId: s.string(),
      description: s.optional(s.string()),
      options: s.optional(s.lazy(() => modifyTransitGatewayOptionsSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayId: "TransitGatewayId",
        description: "Description",
        options: "Options",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
