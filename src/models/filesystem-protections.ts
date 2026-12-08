import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Filesystem Protections was enabled or disabled by the task. */
export const FilesystemProtections = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type FilesystemProtections =
  | (typeof FilesystemProtections)[keyof typeof FilesystemProtections]
  | (string & {});

export const filesystemProtectionsSchema: EnumSchema<FilesystemProtections> =
  s.enumOf<FilesystemProtections>(FilesystemProtections);
