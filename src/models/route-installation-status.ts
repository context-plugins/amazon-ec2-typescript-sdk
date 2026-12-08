import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current installation status of the route in the route table. */
export const RouteInstallationStatus = {
  Installed: "installed",
  Rejected: "rejected",
} as const;
export type RouteInstallationStatus =
  | (typeof RouteInstallationStatus)[keyof typeof RouteInstallationStatus]
  | (string & {});

export const routeInstallationStatusSchema: EnumSchema<RouteInstallationStatus> =
  s.enumOf<RouteInstallationStatus>(RouteInstallationStatus);
