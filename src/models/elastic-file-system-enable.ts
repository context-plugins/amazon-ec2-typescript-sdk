import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to exclude Elastic File System service from account-level encryption
 * enforcement.
 */
export const ElasticFileSystemEnable = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type ElasticFileSystemEnable =
  | (typeof ElasticFileSystemEnable)[keyof typeof ElasticFileSystemEnable]
  | (string & {});

export const elasticFileSystemEnableSchema: EnumSchema<ElasticFileSystemEnable> =
  s.enumOf<ElasticFileSystemEnable>(ElasticFileSystemEnable);
