import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamPrefixListResolverVersion = {
  /**
   * The version number of the IPAM prefix list resolver. Each version is a snapshot of what CIDRs
   * matched your rules at that moment in time. The version number increments every time the CIDR
   * list changes due to infrastructure changes.
   */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPrefixListResolverVersionSchema: Schema<IpamPrefixListResolverVersion> =
  s.object<IpamPrefixListResolverVersion>(
    {
      version: s.optional(s.int()),
      _keysMap: {
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
