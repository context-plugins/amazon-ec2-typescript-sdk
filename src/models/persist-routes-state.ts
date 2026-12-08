import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of route persistence for the route server. */
export const PersistRoutesState = {
  Enabling: "enabling",
  Enabled: "enabled",
  Resetting: "resetting",
  Disabling: "disabling",
  Disabled: "disabled",
  Modifying: "modifying",
} as const;
export type PersistRoutesState = (typeof PersistRoutesState)[keyof typeof PersistRoutesState] | (string & {});

export const persistRoutesStateSchema: EnumSchema<PersistRoutesState> =
  s.enumOf<PersistRoutesState>(PersistRoutesState);
