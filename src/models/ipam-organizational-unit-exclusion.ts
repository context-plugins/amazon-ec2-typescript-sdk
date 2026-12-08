import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamOrganizationalUnitExclusion = {
  /**
   * An Amazon Web Services Organizations entity path. For more information on the entity path, see
   * Understand the Amazon Web Services Organizations entity path in the Amazon Web Services
   * Identity and Access Management User Guide.
   */
  organizationsEntityPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamOrganizationalUnitExclusionSchema: Schema<IpamOrganizationalUnitExclusion> =
  s.object<IpamOrganizationalUnitExclusion>(
    {
      organizationsEntityPath: s.optional(s.string()),
      _keysMap: {
        organizationsEntityPath: "OrganizationsEntityPath",
      },
    },
    { additionalProperties: s.json() },
  );
