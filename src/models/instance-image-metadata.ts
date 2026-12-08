import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageMetadataSchema, type ImageMetadata } from "./image-metadata.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";
import {
  instanceTypeVariantZyktkeSchema,
  type InstanceTypeVariantZyktke,
} from "./instance-type-variant-zyktke.js";
import { operatorResponseSchema, type OperatorResponse } from "./operator-response.js";
import { tagSchema, type Tag } from "./tag.js";

export type InstanceImageMetadata = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The instance type. */
  instanceType?: InstanceTypeVariantZyktke;
  /** The time the instance was launched. */
  launchTime?: Date;
  /** The Availability Zone or Local Zone of the instance. */
  availabilityZone?: string;
  /** The ID of the Availability Zone or Local Zone of the instance. */
  zoneId?: string;
  state?: InstanceState;
  /** The ID of the Amazon Web Services account that owns the instance. */
  ownerId?: string;
  /** Any tags assigned to the instance. */
  tags?: Tag[];
  imageMetadata?: ImageMetadata;
  operator?: OperatorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceImageMetadataSchema: Schema<InstanceImageMetadata> = s.object<InstanceImageMetadata>(
  {
    instanceId: s.optional(s.string()),
    instanceType: s.optional(s.lazy(() => instanceTypeVariantZyktkeSchema)),
    launchTime: s.optional(s.dateTime()),
    availabilityZone: s.optional(s.string()),
    zoneId: s.optional(s.string()),
    state: s.optional(s.lazy(() => instanceStateSchema)),
    ownerId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    imageMetadata: s.optional(s.lazy(() => imageMetadataSchema)),
    operator: s.optional(s.lazy(() => operatorResponseSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      instanceType: "InstanceType",
      launchTime: "LaunchTime",
      availabilityZone: "AvailabilityZone",
      zoneId: "ZoneId",
      state: "State",
      ownerId: "OwnerId",
      tags: "Tags",
      imageMetadata: "ImageMetadata",
      operator: "Operator",
    },
  },
  { additionalProperties: s.json() },
);
