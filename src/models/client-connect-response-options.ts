import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientVpnEndpointAttributeStatusSchema,
  type ClientVpnEndpointAttributeStatus,
} from "./client-vpn-endpoint-attribute-status.js";

export type ClientConnectResponseOptions = {
  /** Indicates whether client connect options are enabled. */
  enabled?: boolean;
  /** The Amazon Resource Name (ARN) of the Lambda function used for connection authorization. */
  lambdaFunctionArn?: string;
  status?: ClientVpnEndpointAttributeStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientConnectResponseOptionsSchema: Schema<ClientConnectResponseOptions> =
  s.object<ClientConnectResponseOptions>(
    {
      enabled: s.optional(s.boolean()),
      lambdaFunctionArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => clientVpnEndpointAttributeStatusSchema)),
      _keysMap: {
        enabled: "Enabled",
        lambdaFunctionArn: "LambdaFunctionArn",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
