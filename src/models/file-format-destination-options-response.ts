import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format for the flow log. */
export const FileFormatDestinationOptionsResponse = {
  PlainText: "plain-text",
  Parquet: "parquet",
} as const;
export type FileFormatDestinationOptionsResponse =
  | (typeof FileFormatDestinationOptionsResponse)[keyof typeof FileFormatDestinationOptionsResponse]
  | (string & {});

export const fileFormatDestinationOptionsResponseSchema: EnumSchema<FileFormatDestinationOptionsResponse> =
  s.enumOf<FileFormatDestinationOptionsResponse>(FileFormatDestinationOptionsResponse);
