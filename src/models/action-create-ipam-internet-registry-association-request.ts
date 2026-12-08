import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rirSchema, type Rir } from "./rir.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateIpamInternetRegistryAssociationRequest = {
  /** @default "CreateIpamInternetRegistryAssociation" */
  action?: "CreateIpamInternetRegistryAssociation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM to associate with the internet registry. */
  ipamId: string;
  /**
   * The Regional Internet Registry to associate with. Possible values: ripe - RIPE NCC (Europe, the
   * Middle East, and Central Asia). apnic - APNIC (Asia Pacific). arin - ARIN (North America).
   * lacnic - LACNIC (Latin America and the Caribbean).
   */
  rir: Rir;
  /**
   * The organization handle at the internet registry (for example, a RIPE NCC organization ID or
   * ARIN Org ID).
   */
  organizationHandle: string;
  /** A description for the internet registry association. */
  description?: string;
  /** The tags to assign to the internet registry association. */
  tagSpecifications?: TagSpecification[];
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, the operation ignores the request, but does not
   * return an error.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateIpamInternetRegistryAssociationRequestSchema: Schema<ActionCreateIpamInternetRegistryAssociationRequest> =
  s.object<ActionCreateIpamInternetRegistryAssociationRequest>(
    {
      action: s.defaulted(
        s.literal("CreateIpamInternetRegistryAssociation"),
        "CreateIpamInternetRegistryAssociation",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamId: s.string(),
      rir: rirSchema,
      organizationHandle: s.string(),
      description: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamId: "IpamId",
        rir: "Rir",
        organizationHandle: "OrganizationHandle",
        description: "Description",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
