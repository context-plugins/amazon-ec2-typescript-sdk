import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snapshotTaskDetailSchema, type SnapshotTaskDetail } from "./snapshot-task-detail.js";
import { tagSchema, type Tag } from "./tag.js";

export type ImportSnapshotResult = {
  /** A description of the import snapshot task. */
  description?: string;
  /** The ID of the import snapshot task. */
  importTaskId?: string;
  snapshotTaskDetail?: SnapshotTaskDetail;
  /** Any tags assigned to the import snapshot task. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importSnapshotResultSchema: Schema<ImportSnapshotResult> = s.object<ImportSnapshotResult>(
  {
    description: s.optional(s.string()),
    importTaskId: s.optional(s.string()),
    snapshotTaskDetail: s.optional(s.lazy(() => snapshotTaskDetailSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      description: "Description",
      importTaskId: "ImportTaskId",
      snapshotTaskDetail: "SnapshotTaskDetail",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
