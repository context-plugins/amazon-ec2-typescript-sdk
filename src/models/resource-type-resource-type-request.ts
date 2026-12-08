import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type. */
export const ResourceTypeResourceTypeRequest = {
  Ec2Instance: "ec2:Instance",
  Ec2LaunchTemplate: "ec2:LaunchTemplate",
  SsmParameter: "ssm:Parameter",
  ImagebuilderImageRecipe: "imagebuilder:ImageRecipe",
  ImagebuilderContainerRecipe: "imagebuilder:ContainerRecipe",
} as const;
export type ResourceTypeResourceTypeRequest =
  | (typeof ResourceTypeResourceTypeRequest)[keyof typeof ResourceTypeResourceTypeRequest]
  | (string & {});

export const resourceTypeResourceTypeRequestSchema: EnumSchema<ResourceTypeResourceTypeRequest> =
  s.enumOf<ResourceTypeResourceTypeRequest>(ResourceTypeResourceTypeRequest);
