function isRecord(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Normalize transport failures without exposing backend prose to the UI.
 * The original AxiosError remains intact for callers that need diagnostics.
 */
export function normalizeApiError(error) {
    const response = error?.response;
    const payload = response?.data;
    const transportCode = error?.code ?? null;
    const isCanceled = transportCode === 'ERR_CANCELED';
    const status = response?.status ?? null;
    const apiMessage = typeof payload?.message_key === 'string' ? payload.message_key : payload?.message;
    const messageKey = typeof apiMessage === 'string' && /^[a-z][a-zA-Z0-9]*(?:[._-][a-zA-Z0-9]+)+$/.test(apiMessage)
        ? apiMessage
        : (status === 401 ? 'errors.unauthorized'
            : status === 403 ? 'errors.forbidden'
                : status === 404 ? 'errors.notFound'
                    : status === 422 ? 'errors.validation'
                        : status === 429 ? 'errors.rateLimited'
                            : status >= 500 ? 'errors.server'
                                : !response && !isCanceled ? 'errors.network' : 'errors.request');

    return {
        status,
        code: typeof payload?.code === 'string' ? payload.code : transportCode,
        message: messageKey,
        messageKey,
        errors: isRecord(payload?.errors)
            ? Object.fromEntries(Object.entries(payload.errors).map(([field, messages]) => [field, (Array.isArray(messages) ? messages : [messages]).map((item) => typeof item === 'string' && /^[a-z][a-zA-Z0-9]*(?:[._-][a-zA-Z0-9]+)+$/.test(item) ? item : 'validation.invalid')]))
            : {},
        isCanceled,
        isNetworkError: !response && !isCanceled,
    };
}

/** Read normalized metadata when available, with a safe fallback for raw errors. */
export function getApiError(error) {
    return error?.apiError ?? normalizeApiError(error);
}
