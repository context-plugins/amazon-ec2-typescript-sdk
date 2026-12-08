import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file format of the exported data. */
export const OutputFormat = {
  Csv: "csv",
  Parquet: "parquet",
} as const;
export type OutputFormat = (typeof OutputFormat)[keyof typeof OutputFormat] | (string & {});

export const outputFormatSchema: EnumSchema<OutputFormat> = s.enumOf<OutputFormat>(OutputFormat);
