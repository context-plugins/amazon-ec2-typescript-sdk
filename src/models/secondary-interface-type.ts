import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of secondary interface. */
export const SecondaryInterfaceType = {
  Secondary: "secondary",
} as const;
export type SecondaryInterfaceType =
  | (typeof SecondaryInterfaceType)[keyof typeof SecondaryInterfaceType]
  | (string & {});

export const secondaryInterfaceTypeSchema: EnumSchema<SecondaryInterfaceType> =
  s.enumOf<SecondaryInterfaceType>(SecondaryInterfaceType);
