import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the CIDR block association. */
export const StateSecondaryNetworkIpv4CidrBlockAssociation = {
  Associating: "associating",
  Associated: "associated",
  AssociationFailed: "association-failed",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
  DisassociationFailed: "disassociation-failed",
} as const;
export type StateSecondaryNetworkIpv4CidrBlockAssociation =
  | (typeof StateSecondaryNetworkIpv4CidrBlockAssociation)[keyof typeof StateSecondaryNetworkIpv4CidrBlockAssociation]
  | (string & {});

export const stateSecondaryNetworkIpv4CidrBlockAssociationSchema: EnumSchema<StateSecondaryNetworkIpv4CidrBlockAssociation> =
  s.enumOf<StateSecondaryNetworkIpv4CidrBlockAssociation>(StateSecondaryNetworkIpv4CidrBlockAssociation);
