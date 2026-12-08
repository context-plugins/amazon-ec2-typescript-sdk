import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { secondaryInterfaceSchema, type SecondaryInterface } from "./secondary-interface.js";

export type DescribeSecondaryInterfacesResult = {
  /** Information about the secondary interfaces. */
  secondaryInterfaces?: SecondaryInterface[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecondaryInterfacesResultSchema: Schema<DescribeSecondaryInterfacesResult> =
  s.object<DescribeSecondaryInterfacesResult>(
    {
      secondaryInterfaces: s.optional(s.array(s.lazy(() => secondaryInterfaceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        secondaryInterfaces: "SecondaryInterfaces",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
