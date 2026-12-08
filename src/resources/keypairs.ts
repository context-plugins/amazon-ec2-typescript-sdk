import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateKeyPairRequestSchema,
  type ActionCreateKeyPairRequest,
} from "../models/action-create-key-pair-request.js";
import {
  actionDeleteKeyPairRequestSchema,
  type ActionDeleteKeyPairRequest,
} from "../models/action-delete-key-pair-request.js";
import {
  actionDescribeKeyPairsRequestSchema,
  type ActionDescribeKeyPairsRequest,
} from "../models/action-describe-key-pairs-request.js";
import {
  actionImportKeyPairRequestSchema,
  type ActionImportKeyPairRequest,
} from "../models/action-import-key-pair-request.js";
import type { Servers } from "../servers.js";

export class Keypairs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Key Pair
   *
   * @remarks
   * Creates an ED25519 or 2048-bit RSA key pair with the specified name and in the specified
   * format. Amazon EC2 stores the public key and displays the private key for you to save to a
   * file. The private key is returned as an unencrypted PEM encoded PKCS#1 private key or an
   * unencrypted PPK formatted private key for use with PuTTY. If a key with the specified name
   * already exists, Amazon EC2 returns an error. The key pair returned to you is available only in
   * the Amazon Web Services Region in which you create it. If you prefer, you can create your own
   * key pair using a third-party tool and upload it to any Region using ImportKeyPair. You can have
   * up to 5,000 key pairs per Amazon Web Services Region. For more information, see Amazon EC2 key
   * pairs in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createKeyPair(
    request: Keypairs.CreateKeyPairRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateKeyPairRequestSchema }],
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
   * Delete Key Pair
   *
   * @remarks
   * Deletes the specified key pair, by removing the public key from Amazon EC2.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteKeyPair(
    request: Keypairs.DeleteKeyPairRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteKeyPairRequestSchema }],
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
   * Describe Key Pairs
   *
   * @remarks
   * Describes the specified key pairs or all of your key pairs. For more information about key
   * pairs, see Amazon EC2 key pairs in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeKeyPairs(
    request: Keypairs.DescribeKeyPairsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeKeyPairs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeKeyPairsRequestSchema }],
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
   * Import Key Pair
   *
   * @remarks
   * Imports the public key from an RSA or ED25519 key pair that you created using a third-party
   * tool. You give Amazon Web Services only the public key. The private key is never transferred
   * between you and Amazon Web Services. For more information about the requirements for importing
   * a key pair, see Create a key pair and import the public key to Amazon EC2 in the Amazon EC2
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importKeyPair(
    request: Keypairs.ImportKeyPairRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ImportKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionImportKeyPairRequestSchema }],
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

export namespace Keypairs {
  export type CreateKeyPairRequestParams = {
    body2: ActionCreateKeyPairRequest;
  };

  export type DeleteKeyPairRequestParams = {
    body2: ActionDeleteKeyPairRequest;
  };

  export type DescribeKeyPairsRequestParams = {
    body2: ActionDescribeKeyPairsRequest;
  };

  export type ImportKeyPairRequestParams = {
    body2: ActionImportKeyPairRequest;
  };
}
