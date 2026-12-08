import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MaintenanceDetails = {
  /** Verify existence of a pending maintenance. */
  pendingMaintenance?: string;
  /** The timestamp after which Amazon Web Services will automatically apply maintenance. */
  maintenanceAutoAppliedAfter?: Date;
  /** Timestamp of last applied maintenance. */
  lastMaintenanceApplied?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maintenanceDetailsSchema: Schema<MaintenanceDetails> = s.object<MaintenanceDetails>(
  {
    pendingMaintenance: s.optional(s.string()),
    maintenanceAutoAppliedAfter: s.optional(s.dateTime()),
    lastMaintenanceApplied: s.optional(s.dateTime()),
    _keysMap: {
      pendingMaintenance: "PendingMaintenance",
      maintenanceAutoAppliedAfter: "MaintenanceAutoAppliedAfter",
      lastMaintenanceApplied: "LastMaintenanceApplied",
    },
  },
  { additionalProperties: s.json() },
);
