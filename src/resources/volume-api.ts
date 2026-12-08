import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachVolumeRequestSchema,
  type ActionAttachVolumeRequest,
} from "../models/action-attach-volume-request.js";
import {
  actionCreateVolumeRequestSchema,
  type ActionCreateVolumeRequest,
} from "../models/action-create-volume-request.js";
import {
  actionDeleteVolumeRequestSchema,
  type ActionDeleteVolumeRequest,
} from "../models/action-delete-volume-request.js";
import {
  actionDescribeVolumesRequestSchema,
  type ActionDescribeVolumesRequest,
} from "../models/action-describe-volumes-request.js";
import {
  actionDetachVolumeRequestSchema,
  type ActionDetachVolumeRequest,
} from "../models/action-detach-volume-request.js";
import {
  actionImportVolumeRequestSchema,
  type ActionImportVolumeRequest,
} from "../models/action-import-volume-request.js";
import {
  actionListVolumesInRecycleBinRequestSchema,
  type ActionListVolumesInRecycleBinRequest,
} from "../models/action-list-volumes-in-recycle-bin-request.js";
import {
  actionModifyVolumeRequestSchema,
  type ActionModifyVolumeRequest,
} from "../models/action-modify-volume-request.js";
import {
  actionRestoreVolumeFromRecycleBinRequestSchema,
  type ActionRestoreVolumeFromRecycleBinRequest,
} from "../models/action-restore-volume-from-recycle-bin-request.js";
import type { Servers } from "../servers.js";

export class VolumeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Volume
   *
   * @remarks
   * Attaches an Amazon EBS volume to a running or stopped instance, and exposes it to the instance
   * with the specified device name. The maximum number of Amazon EBS volumes that you can attach to
   * an instance depends on the instance type. If you exceed the volume attachment limit for an
   * instance type, the attachment request fails with the AttachmentLimitExceeded error. For more
   * information, see Instance volume limits. After you attach an EBS volume, you must make it
   * available for use. For more information, see Make an EBS volume available for use. If a volume
   * has an Amazon Web Services Marketplace product code: The volume can be attached only to a
   * stopped instance. Amazon Web Services Marketplace product codes are copied from the volume to
   * the instance. You must be subscribed to the product. The instance type and operating system of
   * the instance must support the product. For example, you can't detach a volume from a Windows
   * instance and attach it to a Linux instance. For more information, see Attach an Amazon EBS
   * volume to an instance in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachVolume(
    request: VolumeApi.AttachVolumeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachVolume"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachVolumeRequestSchema }],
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
   * Create Volume
   *
   * @remarks
   * Creates an EBS volume that can be attached to an instance in the same Availability Zone. You
   * can create a new empty volume or restore a volume from an EBS snapshot. Any Amazon Web Services
   * Marketplace product codes from the snapshot are propagated to the volume. You can create
   * encrypted volumes. Encrypted volumes must be attached to instances that support Amazon EBS
   * encryption. Volumes that are created from encrypted snapshots are also automatically encrypted.
   * For more information, see Amazon EBS encryption in the Amazon EBS User Guide. You can tag your
   * volumes during creation. For more information, see Tag your Amazon EC2 resources in the Amazon
   * EC2 User Guide. For more information, see Create an Amazon EBS volume in the Amazon EBS User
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
  createVolume(
    request: VolumeApi.CreateVolumeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVolume"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateVolumeRequestSchema }],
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
   * Delete Volume
   *
   * @remarks
   * Deletes the specified EBS volume. The volume must be in the available state (not attached to an
   * instance). The volume can remain in the deleting state for several minutes. For more
   * information, see Delete an Amazon EBS volume in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVolume(
    request: VolumeApi.DeleteVolumeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVolume"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteVolumeRequestSchema }],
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
   * Describe Volumes
   *
   * @remarks
   * Describes the specified EBS volumes or all of your EBS volumes. If you are describing a long
   * list of volumes, we recommend that you paginate the output to make the list more manageable.
   * For more information, see Pagination. For more information about EBS volumes, see Amazon EBS
   * volumes in the Amazon EBS User Guide. We strongly recommend using only paginated requests.
   * Unpaginated requests are susceptible to throttling and timeouts. The order of the elements in
   * the response, including those within nested structures, might vary. Applications should not
   * assume the elements appear in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVolumes(
    request: VolumeApi.DescribeVolumesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVolumes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeVolumesRequestSchema }],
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
   * Detach Volume
   *
   * @remarks
   * Detaches an EBS volume from an instance. Make sure to unmount any file systems on the device
   * within your operating system before detaching the volume. Failure to do so can result in the
   * volume becoming stuck in the busy state while detaching. If this happens, detachment can be
   * delayed indefinitely until you unmount the volume, force detachment, reboot the instance, or
   * all three. If an EBS volume is the root device of an instance, it can't be detached while the
   * instance is running. To detach the root volume, stop the instance first. When a volume with an
   * Amazon Web Services Marketplace product code is detached from an instance, the product code is
   * no longer associated with the instance. You can't detach or force detach volumes that are
   * attached to Amazon Web Services-managed resources. Attempting to do this results in the
   * UnsupportedOperationException exception. For more information, see Detach an Amazon EBS volume
   * in the Amazon EBS User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachVolume(
    request: VolumeApi.DetachVolumeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachVolume"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachVolumeRequestSchema }],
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
   * Import Volume
   *
   * @remarks
   * This API action supports only single-volume VMs. To import multi-volume VMs, use ImportImage
   * instead. To import a disk to a snapshot, use ImportSnapshot instead. Creates an import volume
   * task using metadata from the specified disk image. For information about the import manifest
   * referenced by this API action, see VM Import Manifest. This API action is not supported by the
   * Command Line Interface (CLI).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importVolume(
    request: VolumeApi.ImportVolumeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ImportVolume"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionImportVolumeRequestSchema }],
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
   * List Volumes In Recycle Bin
   *
   * @remarks
   * Lists one or more volumes that are currently in the Recycle Bin.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listVolumesInRecycleBin(
    request: VolumeApi.ListVolumesInRecycleBinRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListVolumesInRecycleBin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListVolumesInRecycleBinRequestSchema }],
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
   * Modify Volume
   *
   * @remarks
   * You can modify several parameters of an existing EBS volume, including volume size, volume
   * type, and IOPS capacity. If your EBS volume is attached to a current-generation EC2 instance
   * type, you might be able to apply these changes without stopping the instance or detaching the
   * volume from it. For more information about modifying EBS volumes, see Amazon EBS Elastic
   * Volumes in the Amazon EBS User Guide. When you complete a resize operation on your volume, you
   * need to extend the volume's file-system size to take advantage of the new storage capacity. For
   * more information, see Extend the file system. For more information, see Monitor the progress of
   * volume modifications in the Amazon EBS User Guide. With previous-generation instance types,
   * resizing an EBS volume might require detaching and reattaching the volume or stopping and
   * restarting the instance. After you initiate a volume modification, you must wait for that
   * modification to reach the completed state before you can initiate another modification for the
   * same volume. You can modify a volume up to four times within a rolling 24-hour period, as long
   * as the volume is in the in-use or available state, and all previous modifications fo
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVolume(
    request: VolumeApi.ModifyVolumeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVolume"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyVolumeRequestSchema }],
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
   * Restore Volume From Recycle Bin
   *
   * @remarks
   * Restores a volume from the Recycle Bin. For more information, see Restore volumes from the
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
  restoreVolumeFromRecycleBin(
    request: VolumeApi.RestoreVolumeFromRecycleBinRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RestoreVolumeFromRecycleBin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRestoreVolumeFromRecycleBinRequestSchema },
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

export namespace VolumeApi {
  export type AttachVolumeRequestParams = {
    body2: ActionAttachVolumeRequest;
  };

  export type CreateVolumeRequestParams = {
    body2: ActionCreateVolumeRequest;
  };

  export type DeleteVolumeRequestParams = {
    body2: ActionDeleteVolumeRequest;
  };

  export type DescribeVolumesRequestParams = {
    body2: ActionDescribeVolumesRequest;
  };

  export type DetachVolumeRequestParams = {
    body2: ActionDetachVolumeRequest;
  };

  export type ImportVolumeRequestParams = {
    body2: ActionImportVolumeRequest;
  };

  export type ListVolumesInRecycleBinRequestParams = {
    body2: ActionListVolumesInRecycleBinRequest;
  };

  export type ModifyVolumeRequestParams = {
    body2: ActionModifyVolumeRequest;
  };

  export type RestoreVolumeFromRecycleBinRequestParams = {
    body2: ActionRestoreVolumeFromRecycleBinRequest;
  };
}
