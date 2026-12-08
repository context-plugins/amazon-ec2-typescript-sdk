import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moveStatusSchema, type MoveStatus } from "./move-status.js";

export type MovingAddressStatus = {
  /** The status of the Elastic IP address that's being moved or restored. */
  moveStatus?: MoveStatus;
  /** The Elastic IP address. */
  publicIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const movingAddressStatusSchema: Schema<MovingAddressStatus> = s.object<MovingAddressStatus>(
  {
    moveStatus: s.optional(s.lazy(() => moveStatusSchema)),
    publicIp: s.optional(s.string()),
    _keysMap: {
      moveStatus: "MoveStatus",
      publicIp: "PublicIp",
    },
  },
  { additionalProperties: s.json() },
);
