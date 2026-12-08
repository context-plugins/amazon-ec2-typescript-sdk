import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trunkInterfaceAssociationSchema,
  type TrunkInterfaceAssociation,
} from "./trunk-interface-association.js";

export type AssociateTrunkInterfaceResult = {
  interfaceAssociation?: TrunkInterfaceAssociation;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateTrunkInterfaceResultSchema: Schema<AssociateTrunkInterfaceResult> =
  s.object<AssociateTrunkInterfaceResult>(
    {
      interfaceAssociation: s.optional(s.lazy(() => trunkInterfaceAssociationSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        interfaceAssociation: "InterfaceAssociation",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
