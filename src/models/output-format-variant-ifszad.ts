import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The file format for the exported data. Parquet format is recommended for large datasets and
 * better compression.
 */
export const OutputFormatVariantIfszad = {
  Csv: "csv",
  Parquet: "parquet",
} as const;
export type OutputFormatVariantIfszad =
  | (typeof OutputFormatVariantIfszad)[keyof typeof OutputFormatVariantIfszad]
  | (string & {});

export const outputFormatVariantIfszadSchema: EnumSchema<OutputFormatVariantIfszad> =
  s.enumOf<OutputFormatVariantIfszad>(OutputFormatVariantIfszad);
