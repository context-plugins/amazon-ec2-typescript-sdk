import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the route server. */
export const StateRouteServer = {
  Pending: "pending",
  Available: "available",
  Modifying: "modifying",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateRouteServer = (typeof StateRouteServer)[keyof typeof StateRouteServer] | (string & {});

export const stateRouteServerSchema: EnumSchema<StateRouteServer> =
  s.enumOf<StateRouteServer>(StateRouteServer);
