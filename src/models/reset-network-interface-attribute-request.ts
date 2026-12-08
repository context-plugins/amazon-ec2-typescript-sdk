import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetNetworkInterfaceAttributeRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /** The source/destination checking attribute. Resets the value to true. */
  sourceDestCheck?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetNetworkInterfaceAttributeRequestSchema: Schema<ResetNetworkInterfaceAttributeRequest> =
  s.object<ResetNetworkInterfaceAttributeRequest>(
    {
      dryRun: s.optional(s.boolean()),
      networkInterfaceId: s.string(),
      sourceDestCheck: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        networkInterfaceId: "NetworkInterfaceId",
        sourceDestCheck: "SourceDestCheck",
      },
    },
    { additionalProperties: s.json() },
  );
