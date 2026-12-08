import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to enable or disable host recovery for the Dedicated Host. For more
 * information, see Host recovery in the Amazon EC2 User Guide.
 */
export const HostRecoveryVariantQeumly = {
  On: "on",
  Off: "off",
} as const;
export type HostRecoveryVariantQeumly =
  | (typeof HostRecoveryVariantQeumly)[keyof typeof HostRecoveryVariantQeumly]
  | (string & {});

export const hostRecoveryVariantQeumlySchema: EnumSchema<HostRecoveryVariantQeumly> =
  s.enumOf<HostRecoveryVariantQeumly>(HostRecoveryVariantQeumly);
