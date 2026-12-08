import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectoryServiceAuthentication = {
  /** The ID of the Active Directory used for authentication. */
  directoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directoryServiceAuthenticationSchema: Schema<DirectoryServiceAuthentication> =
  s.object<DirectoryServiceAuthentication>(
    {
      directoryId: s.optional(s.string()),
      _keysMap: {
        directoryId: "DirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
