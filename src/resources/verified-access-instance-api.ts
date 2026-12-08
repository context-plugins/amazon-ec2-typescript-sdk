import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVerifiedAccessInstanceRequestSchema,
  type ActionCreateVerifiedAccessInstanceRequest,
} from "../models/action-create-verified-access-instance-request.js";
import {
  actionDeleteVerifiedAccessInstanceRequestSchema,
  type ActionDeleteVerifiedAccessInstanceRequest,
} from "../models/action-delete-verified-access-instance-request.js";
import {
  actionDescribeVerifiedAccessInstancesRequestSchema,
  type ActionDescribeVerifiedAccessInstancesRequest,
} from "../models/action-describe-verified-access-instances-request.js";
import {
  actionModifyVerifiedAccessInstanceRequestSchema,
  type ActionModifyVerifiedAccessInstanceRequest,
} from "../models/action-modify-verified-access-instance-request.js";
import type { Servers } from "../servers.js";

export class VerifiedAccessInstanceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Verified Access Instance
   *
   * @remarks
   * An Amazon Web Services Verified Access instance is a regional entity that evaluates application
   * requests and grants access only when your security requirements are met.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVerifiedAccessInstance(
    request: VerifiedAccessInstanceApi.CreateVerifiedAccessInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVerifiedAccessInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateVerifiedAccessInstanceRequestSchema },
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
   * Delete Verified Access Instance
   *
   * @remarks
   * Delete an Amazon Web Services Verified Access instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVerifiedAccessInstance(
    request: VerifiedAccessInstanceApi.DeleteVerifiedAccessInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVerifiedAccessInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteVerifiedAccessInstanceRequestSchema },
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
   * Describe Verified Access Instances
   *
   * @remarks
   * Describes the specified Amazon Web Services Verified Access instances.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVerifiedAccessInstances(
    request: VerifiedAccessInstanceApi.DescribeVerifiedAccessInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVerifiedAccessInstances"),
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
              schema: actionDescribeVerifiedAccessInstancesRequestSchema,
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
   * Modify Verified Access Instance
   *
   * @remarks
   * Modifies the configuration of the specified Amazon Web Services Verified Access instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVerifiedAccessInstance(
    request: VerifiedAccessInstanceApi.ModifyVerifiedAccessInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVerifiedAccessInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyVerifiedAccessInstanceRequestSchema },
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

export namespace VerifiedAccessInstanceApi {
  export type CreateVerifiedAccessInstanceRequestParams = {
    body2: ActionCreateVerifiedAccessInstanceRequest;
  };

  export type DeleteVerifiedAccessInstanceRequestParams = {
    body2: ActionDeleteVerifiedAccessInstanceRequest;
  };

  export type DescribeVerifiedAccessInstancesRequestParams = {
    body2: ActionDescribeVerifiedAccessInstancesRequest;
  };

  export type ModifyVerifiedAccessInstanceRequestParams = {
    body2: ActionModifyVerifiedAccessInstanceRequest;
  };
}
