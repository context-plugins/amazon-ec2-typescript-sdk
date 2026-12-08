import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the volume. */
export const StatusVolumeStatusInfo = {
  Ok: "ok",
  Impaired: "impaired",
  InsufficientData: "insufficient-data",
  Warning: "warning",
} as const;
export type StatusVolumeStatusInfo =
  | (typeof StatusVolumeStatusInfo)[keyof typeof StatusVolumeStatusInfo]
  | (string & {});

export const statusVolumeStatusInfoSchema: EnumSchema<StatusVolumeStatusInfo> =
  s.enumOf<StatusVolumeStatusInfo>(StatusVolumeStatusInfo);
