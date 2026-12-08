import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource type for the tag keys associated with the Flow Logs Amazon EC2 Tags feature fields
 * in your custom log format.
 */
export const ResourceTypeInstance = {
  NetworkInterface: "network-interface",
  Instance: "instance",
  AutoScalingGroup: "auto-scaling-group",
} as const;
export type ResourceTypeInstance =
  | (typeof ResourceTypeInstance)[keyof typeof ResourceTypeInstance]
  | (string & {});

export const resourceTypeInstanceSchema: EnumSchema<ResourceTypeInstance> =
  s.enumOf<ResourceTypeInstance>(ResourceTypeInstance);
