import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeSpotFleetTagSpecificationSchema,
  type ResourceTypeSpotFleetTagSpecification,
} from "./resource-type-spot-fleet-tag-specification.js";
import { tagSchema, type Tag } from "./tag.js";

export type SpotFleetTagSpecification = {
  /**
   * The type of resource. Currently, the only resource type that is supported is instance. To tag
   * the Spot Fleet request on creation, use the TagSpecifications parameter in
   * SpotFleetRequestConfigData .
   */
  resourceType?: ResourceTypeSpotFleetTagSpecification;
  /** The tags. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotFleetTagSpecificationSchema: Schema<SpotFleetTagSpecification> =
  s.object<SpotFleetTagSpecification>(
    {
      resourceType: s.optional(s.lazy(() => resourceTypeSpotFleetTagSpecificationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        resourceType: "ResourceType",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
