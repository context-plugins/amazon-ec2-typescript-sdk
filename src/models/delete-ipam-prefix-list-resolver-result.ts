import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPrefixListResolverSchema, type IpamPrefixListResolver } from "./ipam-prefix-list-resolver.js";

export type DeleteIpamPrefixListResolverResult = {
  ipamPrefixListResolver?: IpamPrefixListResolver;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamPrefixListResolverResultSchema: Schema<DeleteIpamPrefixListResolverResult> =
  s.object<DeleteIpamPrefixListResolverResult>(
    {
      ipamPrefixListResolver: s.optional(s.lazy(() => ipamPrefixListResolverSchema)),
      _keysMap: {
        ipamPrefixListResolver: "IpamPrefixListResolver",
      },
    },
    { additionalProperties: s.json() },
  );
