import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The market type. */
export const MarketTypeLaunchTemplateInstanceMarketOptions = {
  Spot: "spot",
  CapacityBlock: "capacity-block",
  InterruptibleCapacityReservation: "interruptible-capacity-reservation",
  OnDemand: "on-demand",
} as const;
export type MarketTypeLaunchTemplateInstanceMarketOptions =
  | (typeof MarketTypeLaunchTemplateInstanceMarketOptions)[keyof typeof MarketTypeLaunchTemplateInstanceMarketOptions]
  | (string & {});

export const marketTypeLaunchTemplateInstanceMarketOptionsSchema: EnumSchema<MarketTypeLaunchTemplateInstanceMarketOptions> =
  s.enumOf<MarketTypeLaunchTemplateInstanceMarketOptions>(MarketTypeLaunchTemplateInstanceMarketOptions);
