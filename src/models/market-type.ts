import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MarketType = {
  OnDemand: "on-demand",
} as const;
export type MarketType = (typeof MarketType)[keyof typeof MarketType] | (string & {});

export const marketTypeSchema: EnumSchema<MarketType> = s.enumOf<MarketType>(MarketType);
