import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeImageReferenceSchema,
  type ResourceTypeImageReference,
} from "./resource-type-image-reference.js";

export type ImageReference = {
  /** The ID of the referenced image. */
  imageId?: string;
  /** The type of resource referencing the image. */
  resourceType?: ResourceTypeImageReference;
  /** The Amazon Resource Name (ARN) of the resource referencing the image. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageReferenceSchema: Schema<ImageReference> = s.object<ImageReference>(
  {
    imageId: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeImageReferenceSchema)),
    arn: s.optional(s.string()),
    _keysMap: {
      imageId: "ImageId",
      resourceType: "ResourceType",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
