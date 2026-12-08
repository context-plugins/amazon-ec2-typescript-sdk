import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateBlockallsharingSchema, type StateBlockallsharing } from "./state-blockallsharing.js";

export type EnableSnapshotBlockPublicAccessRequest = {
  /**
   * The mode in which to enable block public access for snapshots for the Region. Specify one of
   * the following values: block-all-sharing - Prevents all public sharing of snapshots in the
   * Region. Users in the account will no longer be able to request new public sharing.
   * Additionally, snapshots that are already publicly shared are treated as private and they are no
   * longer publicly available. block-new-sharing - Prevents only new public sharing of snapshots in
   * the Region. Users in the account will no longer be able to request new public sharing. However,
   * snapshots that are already publicly shared, re
   */
  state: StateBlockallsharing;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableSnapshotBlockPublicAccessRequestSchema: Schema<EnableSnapshotBlockPublicAccessRequest> =
  s.object<EnableSnapshotBlockPublicAccessRequest>(
    {
      state: stateBlockallsharingSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        state: "State",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
