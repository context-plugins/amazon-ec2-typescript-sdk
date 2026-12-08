import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Regional Internet Registry. Possible values: ripe - RIPE NCC (Europe, the Middle East, and
 * Central Asia). apnic - APNIC (Asia Pacific). arin - ARIN (North America). lacnic - LACNIC (Latin
 * America and the Caribbean).
 */
export const RirIpamInternetRegistryAssociation = {
  Ripe: "ripe",
  Apnic: "apnic",
  Arin: "arin",
  Lacnic: "lacnic",
  Nicbr: "nicbr",
} as const;
export type RirIpamInternetRegistryAssociation =
  | (typeof RirIpamInternetRegistryAssociation)[keyof typeof RirIpamInternetRegistryAssociation]
  | (string & {});

export const rirIpamInternetRegistryAssociationSchema: EnumSchema<RirIpamInternetRegistryAssociation> =
  s.enumOf<RirIpamInternetRegistryAssociation>(RirIpamInternetRegistryAssociation);
