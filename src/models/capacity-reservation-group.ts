import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationGroup = {
  /** The ARN of the resource group. */
  groupArn?: string;
  /** The ID of the Amazon Web Services account that owns the resource group. */
  ownerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationGroupSchema: Schema<CapacityReservationGroup> =
  s.object<CapacityReservationGroup>(
    {
      groupArn: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      _keysMap: {
        groupArn: "GroupArn",
        ownerId: "OwnerId",
      },
    },
    { additionalProperties: s.json() },
  );
