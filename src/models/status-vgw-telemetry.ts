import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the VPN tunnel. */
export const StatusVgwTelemetry = {
  Up: "UP",
  Down: "DOWN",
} as const;
export type StatusVgwTelemetry = (typeof StatusVgwTelemetry)[keyof typeof StatusVgwTelemetry] | (string & {});

export const statusVgwTelemetrySchema: EnumSchema<StatusVgwTelemetry> =
  s.enumOf<StatusVgwTelemetry>(StatusVgwTelemetry);
