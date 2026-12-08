import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateDisableSnapshotBlockPublicAccessResultSchema,
  type StateDisableSnapshotBlockPublicAccessResult,
} from "./state-disable-snapshot-block-public-access-result.js";

export type DisableSnapshotBlockPublicAccessResult = {
  /** Returns unblocked if the request succeeds. */
  state?: StateDisableSnapshotBlockPublicAccessResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableSnapshotBlockPublicAccessResultSchema: Schema<DisableSnapshotBlockPublicAccessResult> =
  s.object<DisableSnapshotBlockPublicAccessResult>(
    {
      state: s.optional(s.lazy(() => stateDisableSnapshotBlockPublicAccessResultSchema)),
      _keysMap: {
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
