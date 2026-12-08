import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachVerifiedAccessTrustProviderRequestSchema,
  type ActionAttachVerifiedAccessTrustProviderRequest,
} from "../models/action-attach-verified-access-trust-provider-request.js";
import {
  actionCreateVerifiedAccessTrustProviderRequestSchema,
  type ActionCreateVerifiedAccessTrustProviderRequest,
} from "../models/action-create-verified-access-trust-provider-request.js";
import {
  actionDeleteVerifiedAccessTrustProviderRequestSchema,
  type ActionDeleteVerifiedAccessTrustProviderRequest,
} from "../models/action-delete-verified-access-trust-provider-request.js";
import {
  actionDescribeVerifiedAccessTrustProvidersRequestSchema,
  type ActionDescribeVerifiedAccessTrustProvidersRequest,
} from "../models/action-describe-verified-access-trust-providers-request.js";
import {
  actionDetachVerifiedAccessTrustProviderRequestSchema,
  type ActionDetachVerifiedAccessTrustProviderRequest,
} from "../models/action-detach-verified-access-trust-provider-request.js";
import {
  actionModifyVerifiedAccessTrustProviderRequestSchema,
  type ActionModifyVerifiedAccessTrustProviderRequest,
} from "../models/action-modify-verified-access-trust-provider-request.js";
import type { Servers } from "../servers.js";

export class VerifiedAccessTrustProviderApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Verified Access Trust Provider
   *
   * @remarks
   * Attaches the specified Amazon Web Services Verified Access trust provider to the specified
   * Amazon Web Services Verified Access instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachVerifiedAccessTrustProvider(
    request: VerifiedAccessTrustProviderApi.AttachVerifiedAccessTrustProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachVerifiedAccessTrustProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionAttachVerifiedAccessTrustProviderRequestSchema,
            },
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
   * Create Verified Access Trust Provider
   *
   * @remarks
   * A trust provider is a third-party entity that creates, maintains, and manages identity
   * information for users and devices. When an application request is made, the identity
   * information sent by the trust provider is evaluated by Verified Access before allowing or
   * denying the application request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVerifiedAccessTrustProvider(
    request: VerifiedAccessTrustProviderApi.CreateVerifiedAccessTrustProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVerifiedAccessTrustProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionCreateVerifiedAccessTrustProviderRequestSchema,
            },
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
   * Delete Verified Access Trust Provider
   *
   * @remarks
   * Delete an Amazon Web Services Verified Access trust provider.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVerifiedAccessTrustProvider(
    request: VerifiedAccessTrustProviderApi.DeleteVerifiedAccessTrustProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVerifiedAccessTrustProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDeleteVerifiedAccessTrustProviderRequestSchema,
            },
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
   * Describe Verified Access Trust Providers
   *
   * @remarks
   * Describes the specified Amazon Web Services Verified Access trust providers.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVerifiedAccessTrustProviders(
    request: VerifiedAccessTrustProviderApi.DescribeVerifiedAccessTrustProvidersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVerifiedAccessTrustProviders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeVerifiedAccessTrustProvidersRequestSchema,
            },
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
   * Detach Verified Access Trust Provider
   *
   * @remarks
   * Detaches the specified Amazon Web Services Verified Access trust provider from the specified
   * Amazon Web Services Verified Access instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachVerifiedAccessTrustProvider(
    request: VerifiedAccessTrustProviderApi.DetachVerifiedAccessTrustProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachVerifiedAccessTrustProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDetachVerifiedAccessTrustProviderRequestSchema,
            },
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
   * Modify Verified Access Trust Provider
   *
   * @remarks
   * Modifies the configuration of the specified Amazon Web Services Verified Access trust provider.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVerifiedAccessTrustProvider(
    request: VerifiedAccessTrustProviderApi.ModifyVerifiedAccessTrustProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVerifiedAccessTrustProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyVerifiedAccessTrustProviderRequestSchema,
            },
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

export namespace VerifiedAccessTrustProviderApi {
  export type AttachVerifiedAccessTrustProviderRequestParams = {
    body2: ActionAttachVerifiedAccessTrustProviderRequest;
  };

  export type CreateVerifiedAccessTrustProviderRequestParams = {
    body2: ActionCreateVerifiedAccessTrustProviderRequest;
  };

  export type DeleteVerifiedAccessTrustProviderRequestParams = {
    body2: ActionDeleteVerifiedAccessTrustProviderRequest;
  };

  export type DescribeVerifiedAccessTrustProvidersRequestParams = {
    body2: ActionDescribeVerifiedAccessTrustProvidersRequest;
  };

  export type DetachVerifiedAccessTrustProviderRequestParams = {
    body2: ActionDetachVerifiedAccessTrustProviderRequest;
  };

  export type ModifyVerifiedAccessTrustProviderRequestParams = {
    body2: ActionModifyVerifiedAccessTrustProviderRequest;
  };
}
