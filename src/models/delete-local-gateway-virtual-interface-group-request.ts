import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLocalGatewayVirtualInterfaceGroupRequest = {
  /** The ID of the local gateway virtual interface group to delete. */
  localGatewayVirtualInterfaceGroupId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLocalGatewayVirtualInterfaceGroupRequestSchema: Schema<DeleteLocalGatewayVirtualInterfaceGroupRequest> =
  s.object<DeleteLocalGatewayVirtualInterfaceGroupRequest>(
    {
      localGatewayVirtualInterfaceGroupId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        localGatewayVirtualInterfaceGroupId: "LocalGatewayVirtualInterfaceGroupId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
