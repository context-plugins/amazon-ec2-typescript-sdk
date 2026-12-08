import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageRecycleBinInfo = {
  /** The ID of the AMI. */
  imageId?: string;
  /** The name of the AMI. */
  name?: string;
  /** The description of the AMI. */
  description?: string;
  /** The date and time when the AMI entered the Recycle Bin. */
  recycleBinEnterTime?: Date;
  /** The date and time when the AMI is to be permanently deleted from the Recycle Bin. */
  recycleBinExitTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageRecycleBinInfoSchema: Schema<ImageRecycleBinInfo> = s.object<ImageRecycleBinInfo>(
  {
    imageId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    recycleBinEnterTime: s.optional(s.dateTime()),
    recycleBinExitTime: s.optional(s.dateTime()),
    _keysMap: {
      imageId: "ImageId",
      name: "Name",
      description: "Description",
      recycleBinEnterTime: "RecycleBinEnterTime",
      recycleBinExitTime: "RecycleBinExitTime",
    },
  },
  { additionalProperties: s.json() },
);
