import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDetachInternetGatewayRequest = {
  /** @default "DetachInternetGateway" */
  action?: "DetachInternetGateway";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the internet gateway. */
  internetGatewayId: string;
  /** The ID of the VPC. */
  vpcId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDetachInternetGatewayRequestSchema: Schema<ActionDetachInternetGatewayRequest> =
  s.object<ActionDetachInternetGatewayRequest>(
    {
      action: s.defaulted(s.literal("DetachInternetGateway"), "DetachInternetGateway"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      internetGatewayId: s.string(),
      vpcId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        internetGatewayId: "InternetGatewayId",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
