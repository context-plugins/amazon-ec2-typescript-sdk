import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteSecondaryNetworkRequest = {
  /** @default "DeleteSecondaryNetwork" */
  action?: "DeleteSecondaryNetwork";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the secondary network. */
  secondaryNetworkId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteSecondaryNetworkRequestSchema: Schema<ActionDeleteSecondaryNetworkRequest> =
  s.object<ActionDeleteSecondaryNetworkRequest>(
    {
      action: s.defaulted(s.literal("DeleteSecondaryNetwork"), "DeleteSecondaryNetwork"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      secondaryNetworkId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        secondaryNetworkId: "SecondaryNetworkId",
      },
    },
    { additionalProperties: s.json() },
  );
