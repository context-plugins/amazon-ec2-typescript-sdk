import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeKeyPairsRequest = {
  /** @default "DescribeKeyPairs" */
  action?: "DescribeKeyPairs";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The key pair names. Default: Describes all of your key pairs. */
  keyNames?: string[];
  /** The IDs of the key pairs. */
  keyPairIds?: string[];
  /** If true, the public key material is included in the response. Default: false */
  includePublicKey?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. key-pair-id - The ID of the key pair. fingerprint - The fingerprint of the key
   * pair. key-name - The name of the key pair. tag-key - The key of a tag assigned to the resource.
   * Use this filter to find all resources assigned a tag with a specific key, regardless of the tag
   * value. tag: - The key/value combination of a tag assigned to the resource. Use the tag key in
   * the filter name and the tag value as the filter value. For example, to find all resources that
   * have a tag with the key Owner and the value TeamA, specify tag:Owner for the filter name and
   * TeamA for the filter value.
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeKeyPairsRequestSchema: Schema<ActionDescribeKeyPairsRequest> =
  s.object<ActionDescribeKeyPairsRequest>(
    {
      action: s.defaulted(s.literal("DescribeKeyPairs"), "DescribeKeyPairs"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      keyNames: s.optional(s.array(s.string())),
      keyPairIds: s.optional(s.array(s.string())),
      includePublicKey: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        keyNames: "KeyNames",
        keyPairIds: "KeyPairIds",
        includePublicKey: "IncludePublicKey",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
