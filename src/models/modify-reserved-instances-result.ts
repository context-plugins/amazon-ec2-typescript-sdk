import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyReservedInstancesResult = {
  /** The ID for the modification. */
  reservedInstancesModificationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyReservedInstancesResultSchema: Schema<ModifyReservedInstancesResult> =
  s.object<ModifyReservedInstancesResult>(
    {
      reservedInstancesModificationId: s.optional(s.string()),
      _keysMap: {
        reservedInstancesModificationId: "ReservedInstancesModificationId",
      },
    },
    { additionalProperties: s.json() },
  );
