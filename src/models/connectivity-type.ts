import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the NAT gateway supports public or private connectivity. The default is public
 * connectivity.
 */
export const ConnectivityType = {
  Private: "private",
  Public: "public",
} as const;
export type ConnectivityType = (typeof ConnectivityType)[keyof typeof ConnectivityType] | (string & {});

export const connectivityTypeSchema: EnumSchema<ConnectivityType> =
  s.enumOf<ConnectivityType>(ConnectivityType);
