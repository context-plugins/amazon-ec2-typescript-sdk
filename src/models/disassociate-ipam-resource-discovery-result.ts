import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamResourceDiscoveryAssociationSchema,
  type IpamResourceDiscoveryAssociation,
} from "./ipam-resource-discovery-association.js";

export type DisassociateIpamResourceDiscoveryResult = {
  ipamResourceDiscoveryAssociation?: IpamResourceDiscoveryAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateIpamResourceDiscoveryResultSchema: Schema<DisassociateIpamResourceDiscoveryResult> =
  s.object<DisassociateIpamResourceDiscoveryResult>(
    {
      ipamResourceDiscoveryAssociation: s.optional(s.lazy(() => ipamResourceDiscoveryAssociationSchema)),
      _keysMap: {
        ipamResourceDiscoveryAssociation: "IpamResourceDiscoveryAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
