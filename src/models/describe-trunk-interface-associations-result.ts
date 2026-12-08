import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trunkInterfaceAssociationSchema,
  type TrunkInterfaceAssociation,
} from "./trunk-interface-association.js";

export type DescribeTrunkInterfaceAssociationsResult = {
  /** Information about the trunk associations. */
  interfaceAssociations?: TrunkInterfaceAssociation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrunkInterfaceAssociationsResultSchema: Schema<DescribeTrunkInterfaceAssociationsResult> =
  s.object<DescribeTrunkInterfaceAssociationsResult>(
    {
      interfaceAssociations: s.optional(s.array(s.lazy(() => trunkInterfaceAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        interfaceAssociations: "InterfaceAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
