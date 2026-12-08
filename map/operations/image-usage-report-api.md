<!-- Generated file — do not edit; regenerated with the SDK. -->

# ImageUsageReportApi — operations

Accessor: `client.imageUsageReportApi` · Source: `src/resources/image-usage-report-api.ts` · 3 operations · Request types: namespace `ImageUsageReportApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createImageUsageReport

- **Signature**: `createImageUsageReport(request: ImageUsageReportApi.CreateImageUsageReportRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateImageUsageReport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageUsageReportApi.CreateImageUsageReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateImageUsageReportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateImageUsageReportRequest` | `actionCreateImageUsageReportRequestSchema` | `src/models/action-create-image-usage-report-request.ts` |

### deleteImageUsageReport

- **Signature**: `deleteImageUsageReport(request: ImageUsageReportApi.DeleteImageUsageReportRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteImageUsageReport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageUsageReportApi.DeleteImageUsageReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteImageUsageReportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteImageUsageReportRequest` | `actionDeleteImageUsageReportRequestSchema` | `src/models/action-delete-image-usage-report-request.ts` |

### describeImageUsageReports

- **Signature**: `describeImageUsageReports(request: ImageUsageReportApi.DescribeImageUsageReportsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeImageUsageReports`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ImageUsageReportApi.DescribeImageUsageReportsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeImageUsageReportsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeImageUsageReportsRequest` | `actionDescribeImageUsageReportsRequestSchema` | `src/models/action-describe-image-usage-reports-request.ts` |

