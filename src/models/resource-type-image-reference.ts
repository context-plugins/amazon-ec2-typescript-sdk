import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource referencing the image. */
export const ResourceTypeImageReference = {
  Ec2Instance: "ec2:Instance",
  Ec2LaunchTemplate: "ec2:LaunchTemplate",
  SsmParameter: "ssm:Parameter",
  ImagebuilderImageRecipe: "imagebuilder:ImageRecipe",
  ImagebuilderContainerRecipe: "imagebuilder:ContainerRecipe",
} as const;
export type ResourceTypeImageReference =
  | (typeof ResourceTypeImageReference)[keyof typeof ResourceTypeImageReference]
  | (string & {});

export const resourceTypeImageReferenceSchema: EnumSchema<ResourceTypeImageReference> =
  s.enumOf<ResourceTypeImageReference>(ResourceTypeImageReference);
