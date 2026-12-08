import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableIpamInternetRegistryAssociationRequest = {
  /** @default "EnableIpamInternetRegistryAssociation" */
  action?: "EnableIpamInternetRegistryAssociation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM internet registry association to enable. */
  ipamInternetRegistryAssociationId: string;
  /** The RPKI version to use from the Parent Response XML. */
  rpkiVersion: string;
  /** The RPKI service URI for the publication point from the Parent Response XML. */
  serviceUri: string;
  /** The child handle for the BPKI certificate hierarchy from the Parent Response XML. */
  childHandle: string;
  /** The parent handle for the BPKI certificate hierarchy from the Parent Response XML. */
  parentHandle: string;
  /** The parent BPKI Trust Anchor certificate in PEM format from the Parent Response XML. */
  parentBpkiTa: string;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, the operation ignores the request, but does not
   * return an error.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableIpamInternetRegistryAssociationRequestSchema: Schema<ActionEnableIpamInternetRegistryAssociationRequest> =
  s.object<ActionEnableIpamInternetRegistryAssociationRequest>(
    {
      action: s.defaulted(
        s.literal("EnableIpamInternetRegistryAssociation"),
        "EnableIpamInternetRegistryAssociation",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamInternetRegistryAssociationId: s.string(),
      rpkiVersion: s.string(),
      serviceUri: s.string(),
      childHandle: s.string(),
      parentHandle: s.string(),
      parentBpkiTa: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamInternetRegistryAssociationId: "IpamInternetRegistryAssociationId",
        rpkiVersion: "RpkiVersion",
        serviceUri: "ServiceUri",
        childHandle: "ChildHandle",
        parentHandle: "ParentHandle",
        parentBpkiTa: "ParentBpkiTa",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
