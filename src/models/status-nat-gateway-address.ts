import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The address status. */
export const StatusNatGatewayAddress = {
  Assigning: "assigning",
  Unassigning: "unassigning",
  Associating: "associating",
  Disassociating: "disassociating",
  Succeeded: "succeeded",
  Failed: "failed",
} as const;
export type StatusNatGatewayAddress =
  | (typeof StatusNatGatewayAddress)[keyof typeof StatusNatGatewayAddress]
  | (string & {});

export const statusNatGatewayAddressSchema: EnumSchema<StatusNatGatewayAddress> =
  s.enumOf<StatusNatGatewayAddress>(StatusNatGatewayAddress);
