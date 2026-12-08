import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The interface protocol. Valid values are VLAN and GRE. */
export const InterfaceProtocol = {
  Vlan: "VLAN",
  Gre: "GRE",
} as const;
export type InterfaceProtocol = (typeof InterfaceProtocol)[keyof typeof InterfaceProtocol] | (string & {});

export const interfaceProtocolSchema: EnumSchema<InterfaceProtocol> =
  s.enumOf<InterfaceProtocol>(InterfaceProtocol);
