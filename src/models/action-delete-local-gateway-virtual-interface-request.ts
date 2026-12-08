import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteLocalGatewayVirtualInterfaceRequest = {
  /** @default "DeleteLocalGatewayVirtualInterface" */
  action?: "DeleteLocalGatewayVirtualInterface";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the local virtual interface to delete. */
  localGatewayVirtualInterfaceId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteLocalGatewayVirtualInterfaceRequestSchema: Schema<ActionDeleteLocalGatewayVirtualInterfaceRequest> =
  s.object<ActionDeleteLocalGatewayVirtualInterfaceRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteLocalGatewayVirtualInterface"),
        "DeleteLocalGatewayVirtualInterface",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      localGatewayVirtualInterfaceId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        localGatewayVirtualInterfaceId: "LocalGatewayVirtualInterfaceId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
