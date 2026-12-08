import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamInternetRegistryAssociationSchema,
  type IpamInternetRegistryAssociation,
} from "./ipam-internet-registry-association.js";

export type CreateIpamInternetRegistryAssociationResult = {
  ipamInternetRegistryAssociation?: IpamInternetRegistryAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIpamInternetRegistryAssociationResultSchema: Schema<CreateIpamInternetRegistryAssociationResult> =
  s.object<CreateIpamInternetRegistryAssociationResult>(
    {
      ipamInternetRegistryAssociation: s.optional(s.lazy(() => ipamInternetRegistryAssociationSchema)),
      _keysMap: {
        ipamInternetRegistryAssociation: "IpamInternetRegistryAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
