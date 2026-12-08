import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type AssociateIpamResourceDiscoveryRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** An IPAM ID. */
  ipamId: string;
  /** A resource discovery ID. */
  ipamResourceDiscoveryId: string;
  /** Tag specifications. */
  tagSpecifications?: TagSpecification[];
  /** A client token. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateIpamResourceDiscoveryRequestSchema: Schema<AssociateIpamResourceDiscoveryRequest> =
  s.object<AssociateIpamResourceDiscoveryRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamId: s.string(),
      ipamResourceDiscoveryId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        ipamId: "IpamId",
        ipamResourceDiscoveryId: "IpamResourceDiscoveryId",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
