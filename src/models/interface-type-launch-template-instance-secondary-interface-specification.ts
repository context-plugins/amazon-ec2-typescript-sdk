import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of secondary interface. */
export const InterfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecification = {
  Secondary: "secondary",
} as const;
export type InterfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecification =
  | (typeof InterfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecification)[keyof typeof InterfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecification]
  | (string & {});

export const interfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecificationSchema: EnumSchema<InterfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecification> =
  s.enumOf<InterfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecification>(
    InterfaceTypeLaunchTemplateInstanceSecondaryInterfaceSpecification,
  );
