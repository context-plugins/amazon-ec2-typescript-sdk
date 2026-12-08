import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instancePlatformVariantFjzewcSchema,
  type InstancePlatformVariantFjzewc,
} from "./instance-platform-variant-fjzewc.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionPurchaseCapacityBlockRequest = {
  /** @default "PurchaseCapacityBlock" */
  action?: "PurchaseCapacityBlock";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The tags to apply to the Capacity Block during launch. */
  tagSpecifications?: TagSpecification[];
  /** The ID of the Capacity Block offering. */
  capacityBlockOfferingId: string;
  /** The type of operating system for which to reserve capacity. */
  instancePlatform: InstancePlatformVariantFjzewc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPurchaseCapacityBlockRequestSchema: Schema<ActionPurchaseCapacityBlockRequest> =
  s.object<ActionPurchaseCapacityBlockRequest>(
    {
      action: s.defaulted(s.literal("PurchaseCapacityBlock"), "PurchaseCapacityBlock"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      capacityBlockOfferingId: s.string(),
      instancePlatform: instancePlatformVariantFjzewcSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
        capacityBlockOfferingId: "CapacityBlockOfferingId",
        instancePlatform: "InstancePlatform",
      },
    },
    { additionalProperties: s.json() },
  );
