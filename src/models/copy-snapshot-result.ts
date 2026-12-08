import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CopySnapshotResult = {
  /** Any tags applied to the new snapshot. */
  tags?: Tag[];
  /** The ID of the new snapshot. */
  snapshotId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copySnapshotResultSchema: Schema<CopySnapshotResult> = s.object<CopySnapshotResult>(
  {
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    snapshotId: s.optional(s.string()),
    _keysMap: {
      tags: "Tags",
      snapshotId: "SnapshotId",
    },
  },
  { additionalProperties: s.json() },
);
