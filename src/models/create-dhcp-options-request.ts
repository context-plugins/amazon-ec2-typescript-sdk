import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { newDhcpConfigurationSchema, type NewDhcpConfiguration } from "./new-dhcp-configuration.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateDhcpOptionsRequest = {
  /** A DHCP configuration option. */
  dhcpConfigurations: NewDhcpConfiguration[];
  /** The tags to assign to the DHCP option. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDhcpOptionsRequestSchema: Schema<CreateDhcpOptionsRequest> =
  s.object<CreateDhcpOptionsRequest>(
    {
      dhcpConfigurations: s.array(s.lazy(() => newDhcpConfigurationSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        dhcpConfigurations: "DhcpConfigurations",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
