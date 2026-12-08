import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageWatermarkSchema, type ImageWatermark } from "./image-watermark.js";
import { stateImageMetadataSchema, type StateImageMetadata } from "./state-image-metadata.js";

export type ImageMetadata = {
  /** The ID of the AMI. */
  imageId?: string;
  /** The name of the AMI. */
  name?: string;
  /** The ID of the Amazon Web Services account that owns the AMI. */
  ownerId?: string;
  /**
   * The current state of the AMI. If the state is available, the AMI is successfully registered and
   * can be used to launch an instance.
   */
  state?: StateImageMetadata;
  /** The alias of the AMI owner. Valid values: amazon | aws-backup-vault | aws-marketplace */
  imageOwnerAlias?: string;
  /** The date and time the AMI was created. */
  creationDate?: string;
  /**
   * The deprecation date and time of the AMI, in UTC, in the following format:
   * YYYY-MM-DDTHH:MM:SSZ.
   */
  deprecationTime?: string;
  /**
   * If true, the AMI satisfies the criteria for Allowed AMIs and can be discovered and used in the
   * account. If false, the AMI can't be discovered or used in the account. For more information,
   * see Control the discovery and use of AMIs in Amazon EC2 with Allowed AMIs in Amazon EC2 User
   * Guide.
   */
  imageAllowed?: boolean;
  /**
   * Indicates whether the AMI has public launch permissions. A value of true means this AMI has
   * public launch permissions, while false means it has only implicit (AMI owner) or explicit
   * (shared with your account) launch permissions.
   */
  isPublic?: boolean;
  /** The watermarks attached to the AMI. */
  imageWatermarks?: ImageWatermark[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageMetadataSchema: Schema<ImageMetadata> = s.object<ImageMetadata>(
  {
    imageId: s.optional(s.string()),
    name: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateImageMetadataSchema)),
    imageOwnerAlias: s.optional(s.string()),
    creationDate: s.optional(s.string()),
    deprecationTime: s.optional(s.string()),
    imageAllowed: s.optional(s.boolean()),
    isPublic: s.optional(s.boolean()),
    imageWatermarks: s.optional(s.array(s.lazy(() => imageWatermarkSchema))),
    _keysMap: {
      imageId: "ImageId",
      name: "Name",
      ownerId: "OwnerId",
      state: "State",
      imageOwnerAlias: "ImageOwnerAlias",
      creationDate: "CreationDate",
      deprecationTime: "DeprecationTime",
      imageAllowed: "ImageAllowed",
      isPublic: "IsPublic",
      imageWatermarks: "ImageWatermarks",
    },
  },
  { additionalProperties: s.json() },
);
