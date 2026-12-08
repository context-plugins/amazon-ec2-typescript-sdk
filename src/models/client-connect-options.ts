import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientConnectOptions = {
  /** Indicates whether client connect options are enabled. The default is false (not enabled). */
  enabled?: boolean;
  /** The Amazon Resource Name (ARN) of the Lambda function used for connection authorization. */
  lambdaFunctionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientConnectOptionsSchema: Schema<ClientConnectOptions> = s.object<ClientConnectOptions>(
  {
    enabled: s.optional(s.boolean()),
    lambdaFunctionArn: s.optional(s.string()),
    _keysMap: {
      enabled: "Enabled",
      lambdaFunctionArn: "LambdaFunctionArn",
    },
  },
  { additionalProperties: s.json() },
);
