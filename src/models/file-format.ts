import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format for the flow log. The default is plain-text. */
export const FileFormat = {
  PlainText: "plain-text",
  Parquet: "parquet",
} as const;
export type FileFormat = (typeof FileFormat)[keyof typeof FileFormat] | (string & {});

export const fileFormatSchema: EnumSchema<FileFormat> = s.enumOf<FileFormat>(FileFormat);
