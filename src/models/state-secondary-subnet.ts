import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the secondary subnet. */
export const StateSecondarySubnet = {
  CreateInProgress: "create-in-progress",
  CreateComplete: "create-complete",
  CreateFailed: "create-failed",
  DeleteInProgress: "delete-in-progress",
  DeleteComplete: "delete-complete",
  DeleteFailed: "delete-failed",
} as const;
export type StateSecondarySubnet =
  | (typeof StateSecondarySubnet)[keyof typeof StateSecondarySubnet]
  | (string & {});

export const stateSecondarySubnetSchema: EnumSchema<StateSecondarySubnet> =
  s.enumOf<StateSecondarySubnet>(StateSecondarySubnet);
