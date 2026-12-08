import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateSnapshotRequestSchema,
  type ActionCreateSnapshotRequest,
} from "../models/action-create-snapshot-request.js";
import {
  actionCreateSnapshotsRequestSchema,
  type ActionCreateSnapshotsRequest,
} from "../models/action-create-snapshots-request.js";
import {
  actionDeleteSnapshotRequestSchema,
  type ActionDeleteSnapshotRequest,
} from "../models/action-delete-snapshot-request.js";
import {
  actionDescribeSnapshotsRequestSchema,
  type ActionDescribeSnapshotsRequest,
} from "../models/action-describe-snapshots-request.js";
import {
  actionImportSnapshotRequestSchema,
  type ActionImportSnapshotRequest,
} from "../models/action-import-snapshot-request.js";
import {
  actionListSnapshotsInRecycleBinRequestSchema,
  type ActionListSnapshotsInRecycleBinRequest,
} from "../models/action-list-snapshots-in-recycle-bin-request.js";
import {
  actionRestoreSnapshotFromRecycleBinRequestSchema,
  type ActionRestoreSnapshotFromRecycleBinRequest,
} from "../models/action-restore-snapshot-from-recycle-bin-request.js";
import type { Servers } from "../servers.js";

export class SnapshotApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Snapshot
   *
   * @remarks
   * Creates a snapshot of an EBS volume and stores it in Amazon S3. You can use snapshots for
   * backups, to make copies of EBS volumes, and to save data before shutting down an instance. The
   * location of the source EBS volume determines where you can create the snapshot. If the source
   * volume is in a Region, you must create the snapshot in the same Region as the volume. If the
   * source volume is in a Local Zone, you can create the snapshot in the same Local Zone or in its
   * parent Amazon Web Services Region. If the source volume is on an Outpost, you can create the
   * snapshot on the same Outpost or in its parent Amazon Web Services Region. When a snapshot is
   * created, any Amazon Web Services Marketplace product codes that are associated with the source
   * volume are propagated to the snapshot. You can take a snapshot of an attached volume that is in
   * use. However, snapshots only capture data that has been written to your Amazon EBS volume at
   * the time the snapshot command is issued; this might exclude any data that has been cached by
   * any applications or the operating system. If you can pause any file systems on the volume long
   * enough to take a snapshot, your snapshot should be complete. However, if yo
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSnapshot(
    request: SnapshotApi.CreateSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateSnapshotRequestSchema }],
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
   * Create Snapshots
   *
   * @remarks
   * Creates crash-consistent snapshots of multiple EBS volumes attached to an Amazon EC2 instance.
   * Volumes are chosen by specifying an instance. Each volume attached to the specified instance
   * will produce one snapshot that is crash-consistent across the instance. You can include all of
   * the volumes currently attached to the instance, or you can exclude the root volume or specific
   * data (non-root) volumes from the multi-volume snapshot set. The location of the source instance
   * determines where you can create the snapshots. If the source instance is in a Region, you must
   * create the snapshots in the same Region as the instance. If the source instance is in a Local
   * Zone, you can create the snapshots in the same Local Zone or in its parent Amazon Web Services
   * Region. If the source instance is on an Outpost, you can create the snapshots on the same
   * Outpost or in its parent Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSnapshots(
    request: SnapshotApi.CreateSnapshotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateSnapshotsRequestSchema }],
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
   * Delete Snapshot
   *
   * @remarks
   * Deletes the specified snapshot. When you make periodic snapshots of a volume, the snapshots are
   * incremental, and only the blocks on the device that have changed since your last snapshot are
   * saved in the new snapshot. When you delete a snapshot, only the data not needed for any other
   * snapshot is removed. So regardless of which prior snapshots have been deleted, all active
   * snapshots will have access to all the information needed to restore the volume. You cannot
   * delete a snapshot of the root device of an EBS volume used by a registered AMI. You must first
   * deregister the AMI before you can delete the snapshot. For more information, see Delete an
   * Amazon EBS snapshot in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSnapshot(
    request: SnapshotApi.DeleteSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteSnapshotRequestSchema }],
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
   * Describe Snapshots
   *
   * @remarks
   * Describes the specified EBS snapshots available to you or all of the EBS snapshots available to
   * you. The snapshots available to you include public snapshots, private snapshots that you own,
   * and private snapshots owned by other Amazon Web Services accounts for which you have explicit
   * create volume permissions. The create volume permissions fall into the following categories:
   * public: The owner of the snapshot granted create volume permissions for the snapshot to the all
   * group. All Amazon Web Services accounts have create volume permissions for these snapshots.
   * explicit: The owner of the snapshot granted create volume permissions to a specific Amazon Web
   * Services account. implicit: An Amazon Web Services account has implicit create volume
   * permissions for all snapshots it owns. The list of snapshots returned can be filtered by
   * specifying snapshot IDs, snapshot owners, or Amazon Web Services accounts with create volume
   * permissions. If no options are specified, Amazon EC2 returns all snapshots for which you have
   * create volume permissions. If you specify one or more snapshot IDs, only snapshots that have
   * the specified IDs are returned. If you specify an invalid snapshot ID, an error is re
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSnapshots(
    request: SnapshotApi.DescribeSnapshotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeSnapshotsRequestSchema }],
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
   * Import Snapshot
   *
   * @remarks
   * Imports a disk into an EBS snapshot. For more information, see Importing a disk as a snapshot
   * using VM Import/Export in the VM Import/Export User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importSnapshot(
    request: SnapshotApi.ImportSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ImportSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionImportSnapshotRequestSchema }],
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
   * List Snapshots In Recycle Bin
   *
   * @remarks
   * Lists one or more snapshots that are currently in the Recycle Bin.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSnapshotsInRecycleBin(
    request: SnapshotApi.ListSnapshotsInRecycleBinRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListSnapshotsInRecycleBin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListSnapshotsInRecycleBinRequestSchema },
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
   * Restore Snapshot From Recycle Bin
   *
   * @remarks
   * Restores a snapshot from the Recycle Bin. For more information, see Restore snapshots from the
   * Recycle Bin in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreSnapshotFromRecycleBin(
    request: SnapshotApi.RestoreSnapshotFromRecycleBinRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RestoreSnapshotFromRecycleBin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRestoreSnapshotFromRecycleBinRequestSchema },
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

export namespace SnapshotApi {
  export type CreateSnapshotRequestParams = {
    body2: ActionCreateSnapshotRequest;
  };

  export type CreateSnapshotsRequestParams = {
    body2: ActionCreateSnapshotsRequest;
  };

  export type DeleteSnapshotRequestParams = {
    body2: ActionDeleteSnapshotRequest;
  };

  export type DescribeSnapshotsRequestParams = {
    body2: ActionDescribeSnapshotsRequest;
  };

  export type ImportSnapshotRequestParams = {
    body2: ActionImportSnapshotRequest;
  };

  export type ListSnapshotsInRecycleBinRequestParams = {
    body2: ActionListSnapshotsInRecycleBinRequest;
  };

  export type RestoreSnapshotFromRecycleBinRequestParams = {
    body2: ActionRestoreSnapshotFromRecycleBinRequest;
  };
}
