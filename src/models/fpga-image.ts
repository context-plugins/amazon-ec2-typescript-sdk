import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fpgaImageStateSchema, type FpgaImageState } from "./fpga-image-state.js";
import { pciIdSchema, type PciId } from "./pci-id.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";
import { tagSchema, type Tag } from "./tag.js";

export type FpgaImage = {
  /** The FPGA image identifier (AFI ID). */
  fpgaImageId?: string;
  /** The global FPGA image identifier (AGFI ID). */
  fpgaImageGlobalId?: string;
  /** The name of the AFI. */
  name?: string;
  /** The description of the AFI. */
  description?: string;
  /** The version of the Amazon Web Services Shell that was used to create the bitstream. */
  shellVersion?: string;
  pciId?: PciId;
  state?: FpgaImageState;
  /** The date and time the AFI was created. */
  createTime?: Date;
  /** The time of the most recent update to the AFI. */
  updateTime?: Date;
  /** The ID of the Amazon Web Services account that owns the AFI. */
  ownerId?: string;
  /** The alias of the AFI owner. Possible values include self, amazon, and aws-marketplace. */
  ownerAlias?: string;
  /** The product codes for the AFI. */
  productCodes?: ProductCode[];
  /** Any tags assigned to the AFI. */
  tags?: Tag[];
  /** Indicates whether the AFI is public. */
  public?: boolean;
  /** Indicates whether data retention support is enabled for the AFI. */
  dataRetentionSupport?: boolean;
  /** The instance types supported by the AFI. */
  instanceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fpgaImageSchema: Schema<FpgaImage> = s.object<FpgaImage>(
  {
    fpgaImageId: s.optional(s.string()),
    fpgaImageGlobalId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    shellVersion: s.optional(s.string()),
    pciId: s.optional(s.lazy(() => pciIdSchema)),
    state: s.optional(s.lazy(() => fpgaImageStateSchema)),
    createTime: s.optional(s.dateTime()),
    updateTime: s.optional(s.dateTime()),
    ownerId: s.optional(s.string()),
    ownerAlias: s.optional(s.string()),
    productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    public: s.optional(s.boolean()),
    dataRetentionSupport: s.optional(s.boolean()),
    instanceTypes: s.optional(s.array(s.string())),
    _keysMap: {
      fpgaImageId: "FpgaImageId",
      fpgaImageGlobalId: "FpgaImageGlobalId",
      name: "Name",
      description: "Description",
      shellVersion: "ShellVersion",
      pciId: "PciId",
      state: "State",
      createTime: "CreateTime",
      updateTime: "UpdateTime",
      ownerId: "OwnerId",
      ownerAlias: "OwnerAlias",
      productCodes: "ProductCodes",
      tags: "Tags",
      public: "Public",
      dataRetentionSupport: "DataRetentionSupport",
      instanceTypes: "InstanceTypes",
    },
  },
  { additionalProperties: s.json() },
);
