import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current data ingestion status. Initial ingestion may take several hours after enabling
 * Capacity Manager.
 */
export const IngestionStatus = {
  InitialIngestionInProgress: "initial-ingestion-in-progress",
  IngestionComplete: "ingestion-complete",
  IngestionFailed: "ingestion-failed",
} as const;
export type IngestionStatus = (typeof IngestionStatus)[keyof typeof IngestionStatus] | (string & {});

export const ingestionStatusSchema: EnumSchema<IngestionStatus> = s.enumOf<IngestionStatus>(IngestionStatus);
