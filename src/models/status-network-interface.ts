import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the network interface. */
export const StatusNetworkInterface = {
  Available: "available",
  Associated: "associated",
  Attaching: "attaching",
  InUse: "in-use",
  Detaching: "detaching",
} as const;
export type StatusNetworkInterface =
  | (typeof StatusNetworkInterface)[keyof typeof StatusNetworkInterface]
  | (string & {});

export const statusNetworkInterfaceSchema: EnumSchema<StatusNetworkInterface> =
  s.enumOf<StatusNetworkInterface>(StatusNetworkInterface);
