import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PropagatingVgw = {
  /** The ID of the virtual private gateway. */
  gatewayId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propagatingVgwSchema: Schema<PropagatingVgw> = s.object<PropagatingVgw>(
  {
    gatewayId: s.optional(s.string()),
    _keysMap: {
      gatewayId: "GatewayId",
    },
  },
  { additionalProperties: s.json() },
);
