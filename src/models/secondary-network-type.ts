import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the secondary network. */
export const SecondaryNetworkType = {
  Rdma: "rdma",
} as const;
export type SecondaryNetworkType =
  | (typeof SecondaryNetworkType)[keyof typeof SecondaryNetworkType]
  | (string & {});

export const secondaryNetworkTypeSchema: EnumSchema<SecondaryNetworkType> =
  s.enumOf<SecondaryNetworkType>(SecondaryNetworkType);
