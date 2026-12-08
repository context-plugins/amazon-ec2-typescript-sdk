import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of target that the application status check is associated with. Possible values: tag –
 * The check applies to current and future instances with a matching tag key-value pair. instance-id
 * – The check applies to a specific instance.
 */
export const AssociationType = {
  Tag: "tag",
  InstanceId: "instance-id",
} as const;
export type AssociationType = (typeof AssociationType)[keyof typeof AssociationType] | (string & {});

export const associationTypeSchema: EnumSchema<AssociationType> = s.enumOf<AssociationType>(AssociationType);
