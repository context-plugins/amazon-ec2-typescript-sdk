import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCapacityManagerDataExportResult = {
  /**
   * The unique identifier for the created data export configuration. Use this ID to reference the
   * export in other API calls.
   */
  capacityManagerDataExportId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapacityManagerDataExportResultSchema: Schema<CreateCapacityManagerDataExportResult> =
  s.object<CreateCapacityManagerDataExportResult>(
    {
      capacityManagerDataExportId: s.optional(s.string()),
      _keysMap: {
        capacityManagerDataExportId: "CapacityManagerDataExportId",
      },
    },
    { additionalProperties: s.json() },
  );
