import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateEnableSnapshotBlockPublicAccessResultSchema,
  type StateEnableSnapshotBlockPublicAccessResult,
} from "./state-enable-snapshot-block-public-access-result.js";

export type EnableSnapshotBlockPublicAccessResult = {
  /**
   * The state of block public access for snapshots for the account and Region. Returns either
   * block-all-sharing or block-new-sharing if the request succeeds.
   */
  state?: StateEnableSnapshotBlockPublicAccessResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableSnapshotBlockPublicAccessResultSchema: Schema<EnableSnapshotBlockPublicAccessResult> =
  s.object<EnableSnapshotBlockPublicAccessResult>(
    {
      state: s.optional(s.lazy(() => stateEnableSnapshotBlockPublicAccessResultSchema)),
      _keysMap: {
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
