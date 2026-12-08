import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prefixListAssociationSchema, type PrefixListAssociation } from "./prefix-list-association.js";

export type GetManagedPrefixListAssociationsResult = {
  /** Information about the associations. */
  prefixListAssociations?: PrefixListAssociation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getManagedPrefixListAssociationsResultSchema: Schema<GetManagedPrefixListAssociationsResult> =
  s.object<GetManagedPrefixListAssociationsResult>(
    {
      prefixListAssociations: s.optional(s.array(s.lazy(() => prefixListAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        prefixListAssociations: "PrefixListAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
