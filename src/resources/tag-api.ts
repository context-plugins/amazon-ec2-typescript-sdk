import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTagsRequestSchema,
  type ActionCreateTagsRequest,
} from "../models/action-create-tags-request.js";
import {
  actionDeleteTagsRequestSchema,
  type ActionDeleteTagsRequest,
} from "../models/action-delete-tags-request.js";
import {
  actionDescribeTagsRequestSchema,
  type ActionDescribeTagsRequest,
} from "../models/action-describe-tags-request.js";
import type { Servers } from "../servers.js";

export class TagApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Tags
   *
   * @remarks
   * Adds or overwrites only the specified tags for the specified Amazon EC2 resource or resources.
   * When you specify an existing tag key, the value is overwritten with the new value. Each
   * resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys
   * must be unique per resource. For more information about tags, see Tag your Amazon EC2 resources
   * in the Amazon Elastic Compute Cloud User Guide. For more information about creating IAM
   * policies that control users' access to resources based on tags, see Supported resource-level
   * permissions for Amazon EC2 API actions in the Amazon Elastic Compute Cloud User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTags(
    request: TagApi.CreateTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateTagsRequestSchema }],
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
   * Delete Tags
   *
   * @remarks
   * Deletes the specified set of tags from the specified set of resources. To list the current
   * tags, use DescribeTags. For more information about tags, see Tag your Amazon EC2 resources in
   * the Amazon Elastic Compute Cloud User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTags(
    request: TagApi.DeleteTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteTagsRequestSchema }],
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
   * Describe Tags
   *
   * @remarks
   * Describes the specified tags for your EC2 resources. For more information about tags, see Tag
   * your Amazon EC2 resources in the Amazon Elastic Compute Cloud User Guide. We strongly recommend
   * using only paginated requests. Unpaginated requests are susceptible to throttling and timeouts.
   * The order of the elements in the response, including those within nested structures, might
   * vary. Applications should not assume the elements appear in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTags(
    request: TagApi.DescribeTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeTagsRequestSchema }],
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

export namespace TagApi {
  export type CreateTagsRequestParams = {
    body2: ActionCreateTagsRequest;
  };

  export type DeleteTagsRequestParams = {
    body2: ActionDeleteTagsRequest;
  };

  export type DescribeTagsRequestParams = {
    body2: ActionDescribeTagsRequest;
  };
}
