import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateIpamExternalResourceVerificationTokenRequestSchema,
  type ActionCreateIpamExternalResourceVerificationTokenRequest,
} from "../models/action-create-ipam-external-resource-verification-token-request.js";
import {
  actionDeleteIpamExternalResourceVerificationTokenRequestSchema,
  type ActionDeleteIpamExternalResourceVerificationTokenRequest,
} from "../models/action-delete-ipam-external-resource-verification-token-request.js";
import {
  actionDescribeIpamExternalResourceVerificationTokensRequestSchema,
  type ActionDescribeIpamExternalResourceVerificationTokensRequest,
} from "../models/action-describe-ipam-external-resource-verification-tokens-request.js";
import type { Servers } from "../servers.js";

export class IpamExternalResourceVerificationTokenApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ipam External Resource Verification Token
   *
   * @remarks
   * Create a verification token. A verification token is an Amazon Web Services-generated random
   * value that you can use to prove ownership of an external resource. For example, you can use a
   * verification token to validate that you control a public IP address range when you bring an IP
   * address range to Amazon Web Services (BYOIP).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIpamExternalResourceVerificationToken(
    request: IpamExternalResourceVerificationTokenApi.CreateIpamExternalResourceVerificationTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateIpamExternalResourceVerificationToken"),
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
              schema: actionCreateIpamExternalResourceVerificationTokenRequestSchema,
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
   * Delete Ipam External Resource Verification Token
   *
   * @remarks
   * Delete a verification token. A verification token is an Amazon Web Services-generated random
   * value that you can use to prove ownership of an external resource. For example, you can use a
   * verification token to validate that you control a public IP address range when you bring an IP
   * address range to Amazon Web Services (BYOIP).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIpamExternalResourceVerificationToken(
    request: IpamExternalResourceVerificationTokenApi.DeleteIpamExternalResourceVerificationTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteIpamExternalResourceVerificationToken"),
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
              schema: actionDeleteIpamExternalResourceVerificationTokenRequestSchema,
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
   * Describe Ipam External Resource Verification Tokens
   *
   * @remarks
   * Describe verification tokens. A verification token is an Amazon Web Services-generated random
   * value that you can use to prove ownership of an external resource. For example, you can use a
   * verification token to validate that you control a public IP address range when you bring an IP
   * address range to Amazon Web Services (BYOIP).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamExternalResourceVerificationTokens(
    request: IpamExternalResourceVerificationTokenApi.DescribeIpamExternalResourceVerificationTokensRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamExternalResourceVerificationTokens"),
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
              schema: actionDescribeIpamExternalResourceVerificationTokensRequestSchema,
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

export namespace IpamExternalResourceVerificationTokenApi {
  export type CreateIpamExternalResourceVerificationTokenRequestParams = {
    body2: ActionCreateIpamExternalResourceVerificationTokenRequest;
  };

  export type DeleteIpamExternalResourceVerificationTokenRequestParams = {
    body2: ActionDeleteIpamExternalResourceVerificationTokenRequest;
  };

  export type DescribeIpamExternalResourceVerificationTokensRequestParams = {
    body2: ActionDescribeIpamExternalResourceVerificationTokensRequest;
  };
}
