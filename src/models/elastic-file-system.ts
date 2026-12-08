import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The exclusion configuration for Elastic File System service. */
export const ElasticFileSystem = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type ElasticFileSystem = (typeof ElasticFileSystem)[keyof typeof ElasticFileSystem] | (string & {});

export const elasticFileSystemSchema: EnumSchema<ElasticFileSystem> =
  s.enumOf<ElasticFileSystem>(ElasticFileSystem);
