import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeFastSnapshotRestoresRequestSchema,
  type ActionDescribeFastSnapshotRestoresRequest,
} from "../models/action-describe-fast-snapshot-restores-request.js";
import {
  actionDisableFastSnapshotRestoresRequestSchema,
  type ActionDisableFastSnapshotRestoresRequest,
} from "../models/action-disable-fast-snapshot-restores-request.js";
import {
  actionEnableFastSnapshotRestoresRequestSchema,
  type ActionEnableFastSnapshotRestoresRequest,
} from "../models/action-enable-fast-snapshot-restores-request.js";
import type { Servers } from "../servers.js";

export class FastSnapshotRestore {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Fast Snapshot Restores
   *
   * @remarks
   * Describes the state of fast snapshot restores for your snapshots.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFastSnapshotRestores(
    request: FastSnapshotRestore.DescribeFastSnapshotRestoresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeFastSnapshotRestores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeFastSnapshotRestoresRequestSchema },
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
   * Disable Fast Snapshot Restores
   *
   * @remarks
   * Disables fast snapshot restores for the specified snapshots in the specified Availability
   * Zones.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableFastSnapshotRestores(
    request: FastSnapshotRestore.DisableFastSnapshotRestoresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableFastSnapshotRestores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisableFastSnapshotRestoresRequestSchema },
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
   * Enable Fast Snapshot Restores
   *
   * @remarks
   * Enables fast snapshot restores for the specified snapshots in the specified Availability Zones.
   * You get the full benefit of fast snapshot restores after they enter the enabled state. For more
   * information, see Amazon EBS fast snapshot restore in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableFastSnapshotRestores(
    request: FastSnapshotRestore.EnableFastSnapshotRestoresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableFastSnapshotRestores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionEnableFastSnapshotRestoresRequestSchema },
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

export namespace FastSnapshotRestore {
  export type DescribeFastSnapshotRestoresRequestParams = {
    body2: ActionDescribeFastSnapshotRestoresRequest;
  };

  export type DisableFastSnapshotRestoresRequestParams = {
    body2: ActionDisableFastSnapshotRestoresRequest;
  };

  export type EnableFastSnapshotRestoresRequestParams = {
    body2: ActionEnableFastSnapshotRestoresRequest;
  };
}
