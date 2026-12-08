import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeModificationSchema, type VolumeModification } from "./volume-modification.js";

export type DescribeVolumesModificationsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the volume modifications. */
  volumesModifications?: VolumeModification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVolumesModificationsResultSchema: Schema<DescribeVolumesModificationsResult> =
  s.object<DescribeVolumesModificationsResult>(
    {
      nextToken: s.optional(s.string()),
      volumesModifications: s.optional(s.array(s.lazy(() => volumeModificationSchema))),
      _keysMap: {
        nextToken: "NextToken",
        volumesModifications: "VolumesModifications",
      },
    },
    { additionalProperties: s.json() },
  );
