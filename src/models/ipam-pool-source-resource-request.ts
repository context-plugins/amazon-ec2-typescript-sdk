import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeWithoutCapacityreservationSchema,
  type ResourceTypeWithoutCapacityreservation,
} from "./resource-type-without-capacityreservation.js";

export type IpamPoolSourceResourceRequest = {
  /** The source resource ID. */
  resourceId?: string;
  /** The source resource type. */
  resourceType?: ResourceTypeWithoutCapacityreservation;
  /** The source resource Region. */
  resourceRegion?: string;
  /** The source resource owner. */
  resourceOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPoolSourceResourceRequestSchema: Schema<IpamPoolSourceResourceRequest> =
  s.object<IpamPoolSourceResourceRequest>(
    {
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeWithoutCapacityreservationSchema)),
      resourceRegion: s.optional(s.string()),
      resourceOwner: s.optional(s.string()),
      _keysMap: {
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        resourceRegion: "ResourceRegion",
        resourceOwner: "ResourceOwner",
      },
    },
    { additionalProperties: s.json() },
  );
