import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateManagedPrefixListRequestSchema,
  type ActionCreateManagedPrefixListRequest,
} from "../models/action-create-managed-prefix-list-request.js";
import {
  actionDeleteManagedPrefixListRequestSchema,
  type ActionDeleteManagedPrefixListRequest,
} from "../models/action-delete-managed-prefix-list-request.js";
import {
  actionDescribeManagedPrefixListsRequestSchema,
  type ActionDescribeManagedPrefixListsRequest,
} from "../models/action-describe-managed-prefix-lists-request.js";
import {
  actionModifyManagedPrefixListRequestSchema,
  type ActionModifyManagedPrefixListRequest,
} from "../models/action-modify-managed-prefix-list-request.js";
import type { Servers } from "../servers.js";

export class ManagedPrefixListApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Managed Prefix List
   *
   * @remarks
   * Creates a managed prefix list. You can specify entries for the prefix list. Each entry consists
   * of a CIDR block and an optional description.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createManagedPrefixList(
    request: ManagedPrefixListApi.CreateManagedPrefixListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateManagedPrefixList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateManagedPrefixListRequestSchema }],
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
   * Delete Managed Prefix List
   *
   * @remarks
   * Deletes the specified managed prefix list. You must first remove all references to the prefix
   * list in your resources.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteManagedPrefixList(
    request: ManagedPrefixListApi.DeleteManagedPrefixListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteManagedPrefixList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteManagedPrefixListRequestSchema }],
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
   * Describe Managed Prefix Lists
   *
   * @remarks
   * Describes your managed prefix lists and any Amazon Web Services-managed prefix lists.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeManagedPrefixLists(
    request: ManagedPrefixListApi.DescribeManagedPrefixListsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeManagedPrefixLists"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeManagedPrefixListsRequestSchema },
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
   * Modify Managed Prefix List
   *
   * @remarks
   * Modifies the specified managed prefix list. Adding or removing entries in a prefix list creates
   * a new version of the prefix list. Changing the name of the prefix list does not affect the
   * version. If you specify a current version number that does not match the true current version
   * number, the request fails.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyManagedPrefixList(
    request: ManagedPrefixListApi.ModifyManagedPrefixListRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyManagedPrefixList"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyManagedPrefixListRequestSchema }],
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

export namespace ManagedPrefixListApi {
  export type CreateManagedPrefixListRequestParams = {
    body2: ActionCreateManagedPrefixListRequest;
  };

  export type DeleteManagedPrefixListRequestParams = {
    body2: ActionDeleteManagedPrefixListRequest;
  };

  export type DescribeManagedPrefixListsRequestParams = {
    body2: ActionDescribeManagedPrefixListsRequest;
  };

  export type ModifyManagedPrefixListRequestParams = {
    body2: ActionModifyManagedPrefixListRequest;
  };
}
