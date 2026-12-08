import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeDeleteQueuedReservedInstancesError = {
  ReservedInstancesIdInvalid: "reserved-instances-id-invalid",
  ReservedInstancesNotInQueuedState: "reserved-instances-not-in-queued-state",
  UnexpectedError: "unexpected-error",
} as const;
export type CodeDeleteQueuedReservedInstancesError =
  | (typeof CodeDeleteQueuedReservedInstancesError)[keyof typeof CodeDeleteQueuedReservedInstancesError]
  | (string & {});

export const codeDeleteQueuedReservedInstancesErrorSchema: EnumSchema<CodeDeleteQueuedReservedInstancesError> =
  s.enumOf<CodeDeleteQueuedReservedInstancesError>(CodeDeleteQueuedReservedInstancesError);
