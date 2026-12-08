import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkTypeSchema, type NetworkType } from "./network-type.js";

export type AssociatedTargetNetwork = {
  /** The ID of the subnet. */
  networkId?: string;
  /** The target network type. */
  networkType?: NetworkType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatedTargetNetworkSchema: Schema<AssociatedTargetNetwork> =
  s.object<AssociatedTargetNetwork>(
    {
      networkId: s.optional(s.string()),
      networkType: s.optional(s.lazy(() => networkTypeSchema)),
      _keysMap: {
        networkId: "NetworkId",
        networkType: "NetworkType",
      },
    },
    { additionalProperties: s.json() },
  );
