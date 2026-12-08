import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInternetGatewayRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the internet gateway. */
  internetGatewayId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInternetGatewayRequestSchema: Schema<DeleteInternetGatewayRequest> =
  s.object<DeleteInternetGatewayRequest>(
    {
      dryRun: s.optional(s.boolean()),
      internetGatewayId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        internetGatewayId: "InternetGatewayId",
      },
    },
    { additionalProperties: s.json() },
  );
