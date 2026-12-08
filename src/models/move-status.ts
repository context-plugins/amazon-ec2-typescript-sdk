import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Elastic IP address that's being moved or restored. */
export const MoveStatus = {
  MovingToVpc: "movingToVpc",
  RestoringToClassic: "restoringToClassic",
} as const;
export type MoveStatus = (typeof MoveStatus)[keyof typeof MoveStatus] | (string & {});

export const moveStatusSchema: EnumSchema<MoveStatus> = s.enumOf<MoveStatus>(MoveStatus);
