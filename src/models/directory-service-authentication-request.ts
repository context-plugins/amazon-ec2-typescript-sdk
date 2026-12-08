import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectoryServiceAuthenticationRequest = {
  /** The ID of the Active Directory to be used for authentication. */
  directoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directoryServiceAuthenticationRequestSchema: Schema<DirectoryServiceAuthenticationRequest> =
  s.object<DirectoryServiceAuthenticationRequest>(
    {
      directoryId: s.optional(s.string()),
      _keysMap: {
        directoryId: "DirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
