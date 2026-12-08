import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeDeleteQueuedReservedInstancesErrorSchema,
  type CodeDeleteQueuedReservedInstancesError,
} from "./code-delete-queued-reserved-instances-error.js";

export type DeleteQueuedReservedInstancesError = {
  /** The error code. */
  code?: CodeDeleteQueuedReservedInstancesError;
  /** The error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteQueuedReservedInstancesErrorSchema: Schema<DeleteQueuedReservedInstancesError> =
  s.object<DeleteQueuedReservedInstancesError>(
    {
      code: s.optional(s.lazy(() => codeDeleteQueuedReservedInstancesErrorSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
