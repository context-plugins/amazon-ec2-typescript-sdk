import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDisableEbsEncryptionByDefaultRequestSchema,
  type ActionDisableEbsEncryptionByDefaultRequest,
} from "../models/action-disable-ebs-encryption-by-default-request.js";
import {
  actionEnableEbsEncryptionByDefaultRequestSchema,
  type ActionEnableEbsEncryptionByDefaultRequest,
} from "../models/action-enable-ebs-encryption-by-default-request.js";
import {
  actionGetEbsEncryptionByDefaultRequestSchema,
  type ActionGetEbsEncryptionByDefaultRequest,
} from "../models/action-get-ebs-encryption-by-default-request.js";
import type { Servers } from "../servers.js";

export class EbsEncryption {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Disable Ebs Encryption By Default
   *
   * @remarks
   * Disables EBS encryption by default for your account in the current Region. After you disable
   * encryption by default, you can still create encrypted volumes by enabling encryption when you
   * create each volume. Disabling encryption by default does not change the encryption status of
   * your existing volumes. For more information, see Amazon EBS encryption in the Amazon EBS User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableEbsEncryptionByDefault(
    request: EbsEncryption.DisableEbsEncryptionByDefaultRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableEbsEncryptionByDefault"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisableEbsEncryptionByDefaultRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Enable Ebs Encryption By Default
   *
   * @remarks
   * Enables EBS encryption by default for your account in the current Region. After you enable
   * encryption by default, the EBS volumes that you create are always encrypted, either using the
   * default KMS key or the KMS key that you specified when you created each volume. For more
   * information, see Amazon EBS encryption in the Amazon EBS User Guide. Enabling encryption by
   * default has no effect on the encryption status of your existing volumes. After you enable
   * encryption by default, you can no longer launch instances using instance types that do not
   * support encryption. For more information, see Supported instance types.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableEbsEncryptionByDefault(
    request: EbsEncryption.EnableEbsEncryptionByDefaultRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableEbsEncryptionByDefault"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionEnableEbsEncryptionByDefaultRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Ebs Encryption By Default
   *
   * @remarks
   * Describes whether EBS encryption by default is enabled for your account in the current Region.
   * For more information, see Amazon EBS encryption in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEbsEncryptionByDefault(
    request: EbsEncryption.GetEbsEncryptionByDefaultRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetEbsEncryptionByDefault"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetEbsEncryptionByDefaultRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace EbsEncryption {
  export type DisableEbsEncryptionByDefaultRequestParams = {
    body2: ActionDisableEbsEncryptionByDefaultRequest;
  };

  export type EnableEbsEncryptionByDefaultRequestParams = {
    body2: ActionEnableEbsEncryptionByDefaultRequest;
  };

  export type GetEbsEncryptionByDefaultRequestParams = {
    body2: ActionGetEbsEncryptionByDefaultRequest;
  };
}
