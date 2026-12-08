import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localGatewayVirtualInterfaceSchema,
  type LocalGatewayVirtualInterface,
} from "./local-gateway-virtual-interface.js";

export type DeleteLocalGatewayVirtualInterfaceResult = {
  localGatewayVirtualInterface?: LocalGatewayVirtualInterface;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLocalGatewayVirtualInterfaceResultSchema: Schema<DeleteLocalGatewayVirtualInterfaceResult> =
  s.object<DeleteLocalGatewayVirtualInterfaceResult>(
    {
      localGatewayVirtualInterface: s.optional(s.lazy(() => localGatewayVirtualInterfaceSchema)),
      _keysMap: {
        localGatewayVirtualInterface: "LocalGatewayVirtualInterface",
      },
    },
    { additionalProperties: s.json() },
  );
