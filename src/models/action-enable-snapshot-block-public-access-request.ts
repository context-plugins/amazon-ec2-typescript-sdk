import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateBlockallsharingSchema, type StateBlockallsharing } from "./state-blockallsharing.js";

export type ActionEnableSnapshotBlockPublicAccessRequest = {
  /** @default "EnableSnapshotBlockPublicAccess" */
  action?: "EnableSnapshotBlockPublicAccess";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionEnableSnapshotBlockPublicAccessRequestSchema: Schema<ActionEnableSnapshotBlockPublicAccessRequest> =
  s.object<ActionEnableSnapshotBlockPublicAccessRequest>(
    {
      action: s.defaulted(s.literal("EnableSnapshotBlockPublicAccess"), "EnableSnapshotBlockPublicAccess"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      state: stateBlockallsharingSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        state: "State",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
