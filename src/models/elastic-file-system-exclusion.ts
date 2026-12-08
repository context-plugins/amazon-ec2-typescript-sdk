import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude Elastic File System traffic from encryption enforcement. */
export const ElasticFileSystemExclusion = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type ElasticFileSystemExclusion =
  | (typeof ElasticFileSystemExclusion)[keyof typeof ElasticFileSystemExclusion]
  | (string & {});

export const elasticFileSystemExclusionSchema: EnumSchema<ElasticFileSystemExclusion> =
  s.enumOf<ElasticFileSystemExclusion>(ElasticFileSystemExclusion);
