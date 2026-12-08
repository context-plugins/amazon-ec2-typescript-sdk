import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPrefixListResolverTargetSchema,
  type IpamPrefixListResolverTarget,
} from "./ipam-prefix-list-resolver-target.js";

export type ModifyIpamPrefixListResolverTargetResult = {
  ipamPrefixListResolverTarget?: IpamPrefixListResolverTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyIpamPrefixListResolverTargetResultSchema: Schema<ModifyIpamPrefixListResolverTargetResult> =
  s.object<ModifyIpamPrefixListResolverTargetResult>(
    {
      ipamPrefixListResolverTarget: s.optional(s.lazy(() => ipamPrefixListResolverTargetSchema)),
      _keysMap: {
        ipamPrefixListResolverTarget: "IpamPrefixListResolverTarget",
      },
    },
    { additionalProperties: s.json() },
  );
