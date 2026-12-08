import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The entity that manages the state for block public access for snapshots. Possible values include:
 * account - The state is managed by the account. declarative-policy - The state is managed by a
 * declarative policy and can't be modified by the account.
 */
export const ManagedByGetSnapshotBlockPublicAccessStateResult = {
  Account: "account",
  DeclarativePolicy: "declarative-policy",
} as const;
export type ManagedByGetSnapshotBlockPublicAccessStateResult =
  | (typeof ManagedByGetSnapshotBlockPublicAccessStateResult)[keyof typeof ManagedByGetSnapshotBlockPublicAccessStateResult]
  | (string & {});

export const managedByGetSnapshotBlockPublicAccessStateResultSchema: EnumSchema<ManagedByGetSnapshotBlockPublicAccessStateResult> =
  s.enumOf<ManagedByGetSnapshotBlockPublicAccessStateResult>(
    ManagedByGetSnapshotBlockPublicAccessStateResult,
  );
