import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operational status of the BFD session. */
export const StatusRouteServerBfdStatus = {
  Up: "up",
  Down: "down",
} as const;
export type StatusRouteServerBfdStatus =
  | (typeof StatusRouteServerBfdStatus)[keyof typeof StatusRouteServerBfdStatus]
  | (string & {});

export const statusRouteServerBfdStatusSchema: EnumSchema<StatusRouteServerBfdStatus> =
  s.enumOf<StatusRouteServerBfdStatus>(StatusRouteServerBfdStatus);
