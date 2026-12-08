import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the AMI. If the state is available, the image is successfully registered and
 * can be used to launch an instance.
 */
export const State = {
  Pending: "pending",
  Available: "available",
  Invalid: "invalid",
  Deregistered: "deregistered",
  Transient: "transient",
  Failed: "failed",
  Error: "error",
  Disabled: "disabled",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
