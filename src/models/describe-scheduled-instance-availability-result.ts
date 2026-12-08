import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledInstanceAvailabilitySchema,
  type ScheduledInstanceAvailability,
} from "./scheduled-instance-availability.js";

export type DescribeScheduledInstanceAvailabilityResult = {
  /**
   * The token required to retrieve the next set of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the available Scheduled Instances. */
  scheduledInstanceAvailabilitySet?: ScheduledInstanceAvailability[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScheduledInstanceAvailabilityResultSchema: Schema<DescribeScheduledInstanceAvailabilityResult> =
  s.object<DescribeScheduledInstanceAvailabilityResult>(
    {
      nextToken: s.optional(s.string()),
      scheduledInstanceAvailabilitySet: s.optional(
        s.array(s.lazy(() => scheduledInstanceAvailabilitySchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        scheduledInstanceAvailabilitySet: "ScheduledInstanceAvailabilitySet",
      },
    },
    { additionalProperties: s.json() },
  );
