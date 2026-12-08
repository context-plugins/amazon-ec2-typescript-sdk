import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how placement groups spread instances. Host – You can use host only with Outpost
 * placement groups. Rack – No usage restrictions.
 */
export const SpreadLevel = {
  Host: "host",
  Rack: "rack",
} as const;
export type SpreadLevel = (typeof SpreadLevel)[keyof typeof SpreadLevel] | (string & {});

export const spreadLevelSchema: EnumSchema<SpreadLevel> = s.enumOf<SpreadLevel>(SpreadLevel);
