import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the AMI. If the state is available, the AMI is successfully registered and
 * can be used to launch an instance.
 */
export const StateImageMetadata = {
  Pending: "pending",
  Available: "available",
  Invalid: "invalid",
  Deregistered: "deregistered",
  Transient: "transient",
  Failed: "failed",
  Error: "error",
  Disabled: "disabled",
} as const;
export type StateImageMetadata = (typeof StateImageMetadata)[keyof typeof StateImageMetadata] | (string & {});

export const stateImageMetadataSchema: EnumSchema<StateImageMetadata> =
  s.enumOf<StateImageMetadata>(StateImageMetadata);
