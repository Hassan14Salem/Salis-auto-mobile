import { ApiErrorResponseSchema, type LocalizedText } from '../types/jobCard';
import { API_TIMEOUT_MS, getApiBaseUrl } from './config';

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly localizedMessage?: LocalizedText;

  constructor(options: {
    message: string;
    status: number;
    code: string;
    localizedMessage?: LocalizedText;
  }) {
    super(options.message);
    this.name = 'ApiClientError';
    this.status = options.status;
    this.code = options.code;
    this.localizedMessage = options.localizedMessage;
  }
}

async function parseErrorResponse(response: Response): Promise<ApiClientError> {
  let rawJson: unknown = null;
  try {
    rawJson = await response.json();
  } catch {
    return new ApiClientError({
      message: `Request failed with status ${response.status}`,
      status: response.status,
      code: 'HTTP_ERROR',
      localizedMessage: {
        ar: `فشل الطلب مع رمز الحالة ${response.status}`,
        en: `Request failed with status ${response.status}`,
      },
    });
  }

  const parsedError = ApiErrorResponseSchema.safeParse(rawJson);
  if (parsedError.success) {
    return new ApiClientError({
      message: parsedError.data.error.message.en,
      status: response.status,
      code: parsedError.data.error.code,
      localizedMessage: parsedError.data.error.message,
    });
  }

  return new ApiClientError({
    message: `Request failed with status ${response.status}`,
    status: response.status,
    code: 'HTTP_ERROR',
  });
}

export async function fetchValidatedJson<T>(
  path: string,
  init: RequestInit | undefined,
  parse: (data: unknown) => { success: true; data: T } | { success: false },
): Promise<T> {
  const baseUrl = getApiBaseUrl();
  const url = `${baseUrl}${path}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...init?.headers,
      },
    });
  } catch (err: unknown) {
    clearTimeout(timeoutId);
    const isAbort = (err as { name?: string })?.name === 'AbortError';

    throw new ApiClientError({
      message: isAbort
        ? `Request timed out after ${API_TIMEOUT_MS / 1000}s`
        : `Network error while connecting to ${baseUrl}`,
      status: 0,
      code: isAbort ? 'TIMEOUT' : 'NETWORK_ERROR',
      localizedMessage: {
        ar: isAbort
          ? 'انتهت مهلة الاتصال بالخادم. تحقق من تشغيل الخادم والاتصال بالشبكة.'
          : `تعذر الاتصال بالخادم على (${baseUrl}). تحقق من عنوان الخادم والشبكة.`,
        en: isAbort
          ? 'Server request timed out. Please check that the server is running.'
          : `Network error connecting to ${baseUrl}. Check server address and Wi-Fi.`,
      },
    });
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ApiClientError({
      message: 'Invalid JSON response from API',
      status: response.status,
      code: 'INVALID_RESPONSE_JSON',
      localizedMessage: {
        ar: 'استجابة الخادم غير صالحة.',
        en: 'Received invalid JSON response from server.',
      },
    });
  }

  const validated = parse(json);
  if (!validated.success) {
    throw new ApiClientError({
      message: 'API response failed schema validation',
      status: response.status,
      code: 'SCHEMA_VALIDATION_ERROR',
      localizedMessage: {
        ar: 'البيانات المستلمة من الخادم غير مطابقة للمواصفات المتوقعة.',
        en: 'Received malformed data from server.',
      },
    });
  }

  return validated.data;
}
