import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fpgaImageSchema, type FpgaImage } from "./fpga-image.js";

export type DescribeFpgaImagesResult = {
  /** Information about the FPGA images. */
  fpgaImages?: FpgaImage[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFpgaImagesResultSchema: Schema<DescribeFpgaImagesResult> =
  s.object<DescribeFpgaImagesResult>(
    {
      fpgaImages: s.optional(s.array(s.lazy(() => fpgaImageSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fpgaImages: "FpgaImages",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
