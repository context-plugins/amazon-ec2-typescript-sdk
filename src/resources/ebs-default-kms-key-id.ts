import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionGetEbsDefaultKmsKeyIdRequestSchema,
  type ActionGetEbsDefaultKmsKeyIdRequest,
} from "../models/action-get-ebs-default-kms-key-id-request.js";
import {
  actionModifyEbsDefaultKmsKeyIdRequestSchema,
  type ActionModifyEbsDefaultKmsKeyIdRequest,
} from "../models/action-modify-ebs-default-kms-key-id-request.js";
import {
  actionResetEbsDefaultKmsKeyIdRequestSchema,
  type ActionResetEbsDefaultKmsKeyIdRequest,
} from "../models/action-reset-ebs-default-kms-key-id-request.js";
import type { Servers } from "../servers.js";

export class EbsDefaultKmsKeyId {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Ebs Default Kms Key Id
   *
   * @remarks
   * Describes the default KMS key for EBS encryption by default for your account in this Region.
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
  getEbsDefaultKmsKeyId(
    request: EbsDefaultKmsKeyId.GetEbsDefaultKmsKeyIdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetEbsDefaultKmsKeyId"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetEbsDefaultKmsKeyIdRequestSchema }],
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
   * Modify Ebs Default Kms Key Id
   *
   * @remarks
   * Changes the default KMS key for EBS encryption by default for your account in this Region.
   * Amazon Web Services creates a unique Amazon Web Services managed KMS key in each Region for use
   * with encryption by default. If you change the default KMS key to a symmetric customer managed
   * KMS key, it is used instead of the Amazon Web Services managed KMS key. Amazon EBS does not
   * support asymmetric KMS keys. If you delete or disable the customer managed KMS key that you
   * specified for use with encryption by default, your instances will fail to launch. For more
   * information, see Amazon EBS encryption in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyEbsDefaultKmsKeyId(
    request: EbsDefaultKmsKeyId.ModifyEbsDefaultKmsKeyIdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyEbsDefaultKmsKeyId"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyEbsDefaultKmsKeyIdRequestSchema },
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
   * Reset Ebs Default Kms Key Id
   *
   * @remarks
   * Resets the default KMS key for EBS encryption for your account in this Region to the Amazon Web
   * Services managed KMS key for EBS. After resetting the default KMS key to the Amazon Web
   * Services managed KMS key, you can continue to encrypt by a customer managed KMS key by
   * specifying it when you create the volume. For more information, see Amazon EBS encryption in
   * the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetEbsDefaultKmsKeyId(
    request: EbsDefaultKmsKeyId.ResetEbsDefaultKmsKeyIdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResetEbsDefaultKmsKeyId"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionResetEbsDefaultKmsKeyIdRequestSchema }],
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

export namespace EbsDefaultKmsKeyId {
  export type GetEbsDefaultKmsKeyIdRequestParams = {
    body2: ActionGetEbsDefaultKmsKeyIdRequest;
  };

  export type ModifyEbsDefaultKmsKeyIdRequestParams = {
    body2: ActionModifyEbsDefaultKmsKeyIdRequest;
  };

  export type ResetEbsDefaultKmsKeyIdRequestParams = {
    body2: ActionResetEbsDefaultKmsKeyIdRequest;
  };
}
