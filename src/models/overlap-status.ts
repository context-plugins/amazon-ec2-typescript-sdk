import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The overlap status of an IPAM resource. The overlap status tells you if the CIDR for a resource
 * overlaps with another CIDR in the scope. For more information on overlap statuses, see Monitor
 * CIDR usage by resource in the Amazon VPC IPAM User Guide.
 */
export const OverlapStatus = {
  Overlapping: "overlapping",
  Nonoverlapping: "nonoverlapping",
  Ignored: "ignored",
} as const;
export type OverlapStatus = (typeof OverlapStatus)[keyof typeof OverlapStatus] | (string & {});

export const overlapStatusSchema: EnumSchema<OverlapStatus> = s.enumOf<OverlapStatus>(OverlapStatus);
