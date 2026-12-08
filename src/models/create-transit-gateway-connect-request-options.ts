import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTransitGatewayConnectRequestOptions = {
  /** The tunnel protocol. @default "gre" */
  protocol?: "gre";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayConnectRequestOptionsSchema: Schema<CreateTransitGatewayConnectRequestOptions> =
  s.object<CreateTransitGatewayConnectRequestOptions>(
    {
      protocol: s.defaulted(s.literal("gre"), "gre"),
      _keysMap: {
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
