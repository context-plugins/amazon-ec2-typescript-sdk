import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localGatewayVirtualInterfaceGroupSchema,
  type LocalGatewayVirtualInterfaceGroup,
} from "./local-gateway-virtual-interface-group.js";

export type DeleteLocalGatewayVirtualInterfaceGroupResult = {
  localGatewayVirtualInterfaceGroup?: LocalGatewayVirtualInterfaceGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLocalGatewayVirtualInterfaceGroupResultSchema: Schema<DeleteLocalGatewayVirtualInterfaceGroupResult> =
  s.object<DeleteLocalGatewayVirtualInterfaceGroupResult>(
    {
      localGatewayVirtualInterfaceGroup: s.optional(s.lazy(() => localGatewayVirtualInterfaceGroupSchema)),
      _keysMap: {
        localGatewayVirtualInterfaceGroup: "LocalGatewayVirtualInterfaceGroup",
      },
    },
    { additionalProperties: s.json() },
  );
