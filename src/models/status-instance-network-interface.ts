import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the network interface. */
export const StatusInstanceNetworkInterface = {
  Available: "available",
  Associated: "associated",
  Attaching: "attaching",
  InUse: "in-use",
  Detaching: "detaching",
} as const;
export type StatusInstanceNetworkInterface =
  | (typeof StatusInstanceNetworkInterface)[keyof typeof StatusInstanceNetworkInterface]
  | (string & {});

export const statusInstanceNetworkInterfaceSchema: EnumSchema<StatusInstanceNetworkInterface> =
  s.enumOf<StatusInstanceNetworkInterface>(StatusInstanceNetworkInterface);
