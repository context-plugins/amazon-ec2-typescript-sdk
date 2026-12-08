import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeTrunkInterfaceAssociationsRequest = {
  /** @default "DescribeTrunkInterfaceAssociations" */
  action?: "DescribeTrunkInterfaceAssociations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the associations. */
  associationIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters. gre-key - The ID of a trunk interface association. interface-protocol -
   * The interface protocol. Valid values are VLAN and GRE.
   */
  filters?: Filter[];
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTrunkInterfaceAssociationsRequestSchema: Schema<ActionDescribeTrunkInterfaceAssociationsRequest> =
  s.object<ActionDescribeTrunkInterfaceAssociationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeTrunkInterfaceAssociations"),
        "DescribeTrunkInterfaceAssociations",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      associationIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        associationIds: "AssociationIds",
        dryRun: "DryRun",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
