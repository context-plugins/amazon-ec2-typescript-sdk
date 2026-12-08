import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadPermissionSchema, type LoadPermission } from "./load-permission.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";

export type FpgaImageAttribute = {
  /** The ID of the AFI. */
  fpgaImageId?: string;
  /** The name of the AFI. */
  name?: string;
  /** The description of the AFI. */
  description?: string;
  /** The load permissions. */
  loadPermissions?: LoadPermission[];
  /** The product codes. */
  productCodes?: ProductCode[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fpgaImageAttributeSchema: Schema<FpgaImageAttribute> = s.object<FpgaImageAttribute>(
  {
    fpgaImageId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    loadPermissions: s.optional(s.array(s.lazy(() => loadPermissionSchema))),
    productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
    _keysMap: {
      fpgaImageId: "FpgaImageId",
      name: "Name",
      description: "Description",
      loadPermissions: "LoadPermissions",
      productCodes: "ProductCodes",
    },
  },
  { additionalProperties: s.json() },
);
