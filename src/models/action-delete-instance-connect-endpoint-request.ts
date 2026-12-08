import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteInstanceConnectEndpointRequest = {
  /** @default "DeleteInstanceConnectEndpoint" */
  action?: "DeleteInstanceConnectEndpoint";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the EC2 Instance Connect Endpoint to delete. */
  instanceConnectEndpointId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteInstanceConnectEndpointRequestSchema: Schema<ActionDeleteInstanceConnectEndpointRequest> =
  s.object<ActionDeleteInstanceConnectEndpointRequest>(
    {
      action: s.defaulted(s.literal("DeleteInstanceConnectEndpoint"), "DeleteInstanceConnectEndpoint"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceConnectEndpointId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceConnectEndpointId: "InstanceConnectEndpointId",
      },
    },
    { additionalProperties: s.json() },
  );
