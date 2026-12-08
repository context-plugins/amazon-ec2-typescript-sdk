import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of fast snapshot restores for the snapshot. */
export const StateDisableFastSnapshotRestoreSuccessItem = {
  Enabling: "enabling",
  Optimizing: "optimizing",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type StateDisableFastSnapshotRestoreSuccessItem =
  | (typeof StateDisableFastSnapshotRestoreSuccessItem)[keyof typeof StateDisableFastSnapshotRestoreSuccessItem]
  | (string & {});

export const stateDisableFastSnapshotRestoreSuccessItemSchema: EnumSchema<StateDisableFastSnapshotRestoreSuccessItem> =
  s.enumOf<StateDisableFastSnapshotRestoreSuccessItem>(StateDisableFastSnapshotRestoreSuccessItem);
