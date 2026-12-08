import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeRecycleBinInfoSchema, type VolumeRecycleBinInfo } from "./volume-recycle-bin-info.js";

export type ListVolumesInRecycleBinResult = {
  /** Information about the volumes. */
  volumes?: VolumeRecycleBinInfo[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVolumesInRecycleBinResultSchema: Schema<ListVolumesInRecycleBinResult> =
  s.object<ListVolumesInRecycleBinResult>(
    {
      volumes: s.optional(s.array(s.lazy(() => volumeRecycleBinInfoSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        volumes: "Volumes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
