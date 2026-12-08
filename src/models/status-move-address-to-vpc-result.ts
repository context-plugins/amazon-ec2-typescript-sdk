import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the move of the IP address. */
export const StatusMoveAddressToVpcResult = {
  MoveInProgress: "MoveInProgress",
  InVpc: "InVpc",
  InClassic: "InClassic",
} as const;
export type StatusMoveAddressToVpcResult =
  | (typeof StatusMoveAddressToVpcResult)[keyof typeof StatusMoveAddressToVpcResult]
  | (string & {});

export const statusMoveAddressToVpcResultSchema: EnumSchema<StatusMoveAddressToVpcResult> =
  s.enumOf<StatusMoveAddressToVpcResult>(StatusMoveAddressToVpcResult);
