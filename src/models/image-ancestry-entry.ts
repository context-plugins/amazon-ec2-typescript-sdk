import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageAncestryEntry = {
  /** The date and time when this AMI was created. */
  creationDate?: Date;
  /** The ID of this AMI. */
  imageId?: string;
  /**
   * The owner alias (amazon | aws-backup-vault | aws-marketplace ) of this AMI, if one is assigned.
   * Otherwise, the value is null.
   */
  imageOwnerAlias?: string;
  /** The ID of the parent AMI. */
  sourceImageId?: string;
  /** The Amazon Web Services Region of the parent AMI. */
  sourceImageRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageAncestryEntrySchema: Schema<ImageAncestryEntry> = s.object<ImageAncestryEntry>(
  {
    creationDate: s.optional(s.dateTime()),
    imageId: s.optional(s.string()),
    imageOwnerAlias: s.optional(s.string()),
    sourceImageId: s.optional(s.string()),
    sourceImageRegion: s.optional(s.string()),
    _keysMap: {
      creationDate: "CreationDate",
      imageId: "ImageId",
      imageOwnerAlias: "ImageOwnerAlias",
      sourceImageId: "SourceImageId",
      sourceImageRegion: "SourceImageRegion",
    },
  },
  { additionalProperties: s.json() },
);
