import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerStatusGetCapacityManagerAttributesResultSchema,
  type CapacityManagerStatusGetCapacityManagerAttributesResult,
} from "./capacity-manager-status-get-capacity-manager-attributes-result.js";
import { ingestionStatusSchema, type IngestionStatus } from "./ingestion-status.js";

export type GetCapacityManagerAttributesResult = {
  /** The current status of Capacity Manager. */
  capacityManagerStatus?: CapacityManagerStatusGetCapacityManagerAttributesResult;
  /** Indicates whether Organizations access is enabled for cross-account data aggregation. */
  organizationsAccess?: boolean;
  /**
   * The number of active data export configurations for this account. This count includes all data
   * exports regardless of their current delivery status.
   */
  dataExportCount?: number;
  /**
   * The current data ingestion status. Initial ingestion may take several hours after enabling
   * Capacity Manager.
   */
  ingestionStatus?: IngestionStatus;
  /**
   * A descriptive message providing additional details about the current ingestion status. This may
   * include error information if ingestion has failed or progress details during initial setup.
   */
  ingestionStatusMessage?: string;
  /**
   * The timestamp of the earliest data point available in Capacity Manager, in milliseconds since
   * epoch. This indicates how far back historical data is available for queries.
   */
  earliestDatapointTimestamp?: Date;
  /**
   * The timestamp of the most recent data point ingested by Capacity Manager, in milliseconds since
   * epoch. This indicates how current your capacity data is.
   */
  latestDatapointTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityManagerAttributesResultSchema: Schema<GetCapacityManagerAttributesResult> =
  s.object<GetCapacityManagerAttributesResult>(
    {
      capacityManagerStatus: s.optional(
        s.lazy(() => capacityManagerStatusGetCapacityManagerAttributesResultSchema),
      ),
      organizationsAccess: s.optional(s.boolean()),
      dataExportCount: s.optional(s.int()),
      ingestionStatus: s.optional(s.lazy(() => ingestionStatusSchema)),
      ingestionStatusMessage: s.optional(s.string()),
      earliestDatapointTimestamp: s.optional(s.dateTime()),
      latestDatapointTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        capacityManagerStatus: "CapacityManagerStatus",
        organizationsAccess: "OrganizationsAccess",
        dataExportCount: "DataExportCount",
        ingestionStatus: "IngestionStatus",
        ingestionStatusMessage: "IngestionStatusMessage",
        earliestDatapointTimestamp: "EarliestDatapointTimestamp",
        latestDatapointTimestamp: "LatestDatapointTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
