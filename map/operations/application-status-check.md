<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApplicationStatusCheck — operations

Accessor: `client.applicationStatusCheck` · Source: `src/resources/application-status-check.ts` · 6 operations · Request types: namespace `ApplicationStatusCheck`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateApplicationStatusCheck

- **Signature**: `associateApplicationStatusCheck(request: ApplicationStatusCheck.AssociateApplicationStatusCheckRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=AssociateApplicationStatusCheck`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ApplicationStatusCheck.AssociateApplicationStatusCheckRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateApplicationStatusCheckRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateApplicationStatusCheckRequest` | `actionAssociateApplicationStatusCheckRequestSchema` | `src/models/action-associate-application-status-check-request.ts` |

### createApplicationStatusCheck

- **Signature**: `createApplicationStatusCheck(request: ApplicationStatusCheck.CreateApplicationStatusCheckRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateApplicationStatusCheck`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ApplicationStatusCheck.CreateApplicationStatusCheckRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateApplicationStatusCheckRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateApplicationStatusCheckRequest` | `actionCreateApplicationStatusCheckRequestSchema` | `src/models/action-create-application-status-check-request.ts` |

### deleteApplicationStatusCheck

- **Signature**: `deleteApplicationStatusCheck(request: ApplicationStatusCheck.DeleteApplicationStatusCheckRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteApplicationStatusCheck`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ApplicationStatusCheck.DeleteApplicationStatusCheckRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteApplicationStatusCheckRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteApplicationStatusCheckRequest` | `actionDeleteApplicationStatusCheckRequestSchema` | `src/models/action-delete-application-status-check-request.ts` |

### describeApplicationStatusChecks

- **Signature**: `describeApplicationStatusChecks(request: ApplicationStatusCheck.DescribeApplicationStatusChecksRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeApplicationStatusChecks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ApplicationStatusCheck.DescribeApplicationStatusChecksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeApplicationStatusChecksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeApplicationStatusChecksRequest` | `actionDescribeApplicationStatusChecksRequestSchema` | `src/models/action-describe-application-status-checks-request.ts` |

### disassociateApplicationStatusCheck

- **Signature**: `disassociateApplicationStatusCheck(request: ApplicationStatusCheck.DisassociateApplicationStatusCheckRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DisassociateApplicationStatusCheck`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ApplicationStatusCheck.DisassociateApplicationStatusCheckRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisassociateApplicationStatusCheckRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisassociateApplicationStatusCheckRequest` | `actionDisassociateApplicationStatusCheckRequestSchema` | `src/models/action-disassociate-application-status-check-request.ts` |

### modifyApplicationStatusCheck

- **Signature**: `modifyApplicationStatusCheck(request: ApplicationStatusCheck.ModifyApplicationStatusCheckRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyApplicationStatusCheck`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ApplicationStatusCheck.ModifyApplicationStatusCheckRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyApplicationStatusCheckRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyApplicationStatusCheckRequest` | `actionModifyApplicationStatusCheckRequestSchema` | `src/models/action-modify-application-status-check-request.ts` |

