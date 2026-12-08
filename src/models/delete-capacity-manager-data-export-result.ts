import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCapacityManagerDataExportResult = {
  /** The unique identifier of the deleted data export configuration. */
  capacityManagerDataExportId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCapacityManagerDataExportResultSchema: Schema<DeleteCapacityManagerDataExportResult> =
  s.object<DeleteCapacityManagerDataExportResult>(
    {
      capacityManagerDataExportId: s.optional(s.string()),
      _keysMap: {
        capacityManagerDataExportId: "CapacityManagerDataExportId",
      },
    },
    { additionalProperties: s.json() },
  );
