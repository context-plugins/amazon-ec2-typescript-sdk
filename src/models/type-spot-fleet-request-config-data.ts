import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of request. Indicates whether the Spot Fleet only requests the target capacity or also
 * attempts to maintain it. When this value is request, the Spot Fleet only places the required
 * requests. It does not attempt to replenish Spot Instances if capacity is diminished, nor does it
 * submit requests in alternative Spot pools if capacity is not available. When this value is
 * maintain, the Spot Fleet maintains the target capacity. The Spot Fleet places the required
 * requests to meet capacity and automatically replenishes any interrupted instances. Default:
 * maintain. instant is listed but is not u
 */
export const TypeSpotFleetRequestConfigData = {
  Request: "request",
  Maintain: "maintain",
  Instant: "instant",
} as const;
export type TypeSpotFleetRequestConfigData =
  | (typeof TypeSpotFleetRequestConfigData)[keyof typeof TypeSpotFleetRequestConfigData]
  | (string & {});

export const typeSpotFleetRequestConfigDataSchema: EnumSchema<TypeSpotFleetRequestConfigData> =
  s.enumOf<TypeSpotFleetRequestConfigData>(TypeSpotFleetRequestConfigData);
