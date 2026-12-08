import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The service state. */
export const ServiceState = {
  Pending: "Pending",
  Available: "Available",
  Deleting: "Deleting",
  Deleted: "Deleted",
  Failed: "Failed",
} as const;
export type ServiceState = (typeof ServiceState)[keyof typeof ServiceState] | (string & {});

export const serviceStateSchema: EnumSchema<ServiceState> = s.enumOf<ServiceState>(ServiceState);
