import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the local gateway virtual interface. */
export const ConfigurationState = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type ConfigurationState = (typeof ConfigurationState)[keyof typeof ConfigurationState] | (string & {});

export const configurationStateSchema: EnumSchema<ConfigurationState> =
  s.enumOf<ConfigurationState>(ConfigurationState);
