import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPrefixListResolverTargetSchema,
  type IpamPrefixListResolverTarget,
} from "./ipam-prefix-list-resolver-target.js";

export type DeleteIpamPrefixListResolverTargetResult = {
  ipamPrefixListResolverTarget?: IpamPrefixListResolverTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamPrefixListResolverTargetResultSchema: Schema<DeleteIpamPrefixListResolverTargetResult> =
  s.object<DeleteIpamPrefixListResolverTargetResult>(
    {
      ipamPrefixListResolverTarget: s.optional(s.lazy(() => ipamPrefixListResolverTargetSchema)),
      _keysMap: {
        ipamPrefixListResolverTarget: "IpamPrefixListResolverTarget",
      },
    },
    { additionalProperties: s.json() },
  );
