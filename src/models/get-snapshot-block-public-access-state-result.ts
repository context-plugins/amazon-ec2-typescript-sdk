import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedByGetSnapshotBlockPublicAccessStateResultSchema,
  type ManagedByGetSnapshotBlockPublicAccessStateResult,
} from "./managed-by-get-snapshot-block-public-access-state-result.js";
import {
  stateGetSnapshotBlockPublicAccessStateResultSchema,
  type StateGetSnapshotBlockPublicAccessStateResult,
} from "./state-get-snapshot-block-public-access-state-result.js";

export type GetSnapshotBlockPublicAccessStateResult = {
  /**
   * The current state of block public access for snapshots. Possible values include:
   * block-all-sharing - All public sharing of snapshots is blocked. Users in the account can't
   * request new public sharing. Additionally, snapshots that were already publicly shared are
   * treated as private and are not publicly available. block-new-sharing - Only new public sharing
   * of snapshots is blocked. Users in the account can't request new public sharing. However,
   * snapshots that were already publicly shared, remain publicly available. unblocked - Public
   * sharing is not blocked. Users can publicly share snapshots.
   */
  state?: StateGetSnapshotBlockPublicAccessStateResult;
  /**
   * The entity that manages the state for block public access for snapshots. Possible values
   * include: account - The state is managed by the account. declarative-policy - The state is
   * managed by a declarative policy and can't be modified by the account.
   */
  managedBy?: ManagedByGetSnapshotBlockPublicAccessStateResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSnapshotBlockPublicAccessStateResultSchema: Schema<GetSnapshotBlockPublicAccessStateResult> =
  s.object<GetSnapshotBlockPublicAccessStateResult>(
    {
      state: s.optional(s.lazy(() => stateGetSnapshotBlockPublicAccessStateResultSchema)),
      managedBy: s.optional(s.lazy(() => managedByGetSnapshotBlockPublicAccessStateResultSchema)),
      _keysMap: {
        state: "State",
        managedBy: "ManagedBy",
      },
    },
    { additionalProperties: s.json() },
  );
