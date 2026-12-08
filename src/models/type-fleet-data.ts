import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of request. Indicates whether the EC2 Fleet only requests the target capacity, or also
 * attempts to maintain it. If you request a certain target capacity, EC2 Fleet only places the
 * required requests; it does not attempt to replenish instances if capacity is diminished, and it
 * does not submit requests in alternative capacity pools if capacity is unavailable. To maintain a
 * certain target capacity, EC2 Fleet places the required requests to meet this target capacity. It
 * also automatically replenishes any interrupted Spot Instances. Default: maintain.
 */
export const TypeFleetData = {
  Request: "request",
  Maintain: "maintain",
  Instant: "instant",
} as const;
export type TypeFleetData = (typeof TypeFleetData)[keyof typeof TypeFleetData] | (string & {});

export const typeFleetDataSchema: EnumSchema<TypeFleetData> = s.enumOf<TypeFleetData>(TypeFleetData);
