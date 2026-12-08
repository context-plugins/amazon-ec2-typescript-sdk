import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeVariantGebnosSchema, type AttributeVariantGebnos } from "./attribute-variant-gebnos.js";

export type ResetSnapshotAttributeRequest = {
  /**
   * The attribute to reset. Currently, only the attribute for permission to create volumes can be
   * reset.
   */
  attribute: AttributeVariantGebnos;
  /** The ID of the snapshot. */
  snapshotId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetSnapshotAttributeRequestSchema: Schema<ResetSnapshotAttributeRequest> =
  s.object<ResetSnapshotAttributeRequest>(
    {
      attribute: attributeVariantGebnosSchema,
      snapshotId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        attribute: "Attribute",
        snapshotId: "SnapshotId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
