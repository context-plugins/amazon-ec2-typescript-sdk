import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReservedInstancesId = {
  /** The ID of the Reserved Instance. */
  reservedInstancesId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstancesIdSchema: Schema<ReservedInstancesId> = s.object<ReservedInstancesId>(
  {
    reservedInstancesId: s.optional(s.string()),
    _keysMap: {
      reservedInstancesId: "ReservedInstancesId",
    },
  },
  { additionalProperties: s.json() },
);
