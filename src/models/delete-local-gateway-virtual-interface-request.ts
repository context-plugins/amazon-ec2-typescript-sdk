import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLocalGatewayVirtualInterfaceRequest = {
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

export const deleteLocalGatewayVirtualInterfaceRequestSchema: Schema<DeleteLocalGatewayVirtualInterfaceRequest> =
  s.object<DeleteLocalGatewayVirtualInterfaceRequest>(
    {
      localGatewayVirtualInterfaceId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        localGatewayVirtualInterfaceId: "LocalGatewayVirtualInterfaceId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
