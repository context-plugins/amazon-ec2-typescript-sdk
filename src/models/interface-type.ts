import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of secondary interface. */
export const InterfaceType = {
  Secondary: "secondary",
} as const;
export type InterfaceType = (typeof InterfaceType)[keyof typeof InterfaceType] | (string & {});

export const interfaceTypeSchema: EnumSchema<InterfaceType> = s.enumOf<InterfaceType>(InterfaceType);
