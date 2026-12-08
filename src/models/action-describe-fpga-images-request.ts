import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeFpgaImagesRequest = {
  /** @default "DescribeFpgaImages" */
  action?: "DescribeFpgaImages";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The AFI IDs. */
  fpgaImageIds?: string[];
  /**
   * Filters the AFI by owner. Specify an Amazon Web Services account ID, self (owner is the sender
   * of the request), or an Amazon Web Services owner alias (valid values are amazon |
   * aws-marketplace).
   */
  owners?: string[];
  /**
   * The filters. create-time - The creation time of the AFI. fpga-image-id - The FPGA image
   * identifier (AFI ID). fpga-image-global-id - The global FPGA image identifier (AGFI ID). name -
   * The name of the AFI. owner-id - The Amazon Web Services account ID of the AFI owner.
   * product-code - The product code. shell-version - The version of the Amazon Web Services Shell
   * that was used to create the bitstream. state - The state of the AFI (pending | failed |
   * available | unavailable). tag: - The key/value combination of a tag assigned to the resource.
   * Use the tag key in the filter name and the tag value as
   */
  filters?: Filter[];
  /** The token to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeFpgaImagesRequestSchema: Schema<ActionDescribeFpgaImagesRequest> =
  s.object<ActionDescribeFpgaImagesRequest>(
    {
      action: s.defaulted(s.literal("DescribeFpgaImages"), "DescribeFpgaImages"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      fpgaImageIds: s.optional(s.array(s.string())),
      owners: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        fpgaImageIds: "FpgaImageIds",
        owners: "Owners",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
