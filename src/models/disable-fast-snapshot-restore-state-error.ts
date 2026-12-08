import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableFastSnapshotRestoreStateError = {
  /** The error code. */
  code?: string;
  /** The error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableFastSnapshotRestoreStateErrorSchema: Schema<DisableFastSnapshotRestoreStateError> =
  s.object<DisableFastSnapshotRestoreStateError>(
    {
      code: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
