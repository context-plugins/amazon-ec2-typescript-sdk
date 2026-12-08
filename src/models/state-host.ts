import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Dedicated Host's state. */
export const StateHost = {
  Available: "available",
  UnderAssessment: "under-assessment",
  PermanentFailure: "permanent-failure",
  Released: "released",
  ReleasedPermanentFailure: "released-permanent-failure",
  Pending: "pending",
  Configuring: "configuring",
} as const;
export type StateHost = (typeof StateHost)[keyof typeof StateHost] | (string & {});

export const stateHostSchema: EnumSchema<StateHost> = s.enumOf<StateHost>(StateHost);
