import { flatten } from 'valibot'

import { logger } from '~~/shared/utils/logger'

/* eslint-disable -- too difficult to use real types */
export function useForm<T>(onSubmit: (x: T) => Promise<void>) {
    const errors = ref<FormErrors>({ global: undefined, fields: {} })
    const isLoading = ref(false)

    function resetErrors() {
        errors.value = { global: undefined, fields: {} }
    }

    function handleApiError(responseData: any) {
        if (responseData.issues === undefined) {
            errors.value.global = responseData.message
            return
        }

        const flatErrors = flatten(responseData.issues)

        const errorMessage = responseData.message

        if (flatErrors.nested === undefined) {
            errors.value.global = errorMessage
            return
        }

        errors.value.fields = simplifyErrors(flatErrors.nested)

        const isSameError = Object.values(errors.value.fields).includes(
            errorMessage,
        )

        if (isSameError) {
            errors.value.global = errorMessage
        }
    }

    async function handleSubmit(values: T) {
        isLoading.value = true
        resetErrors()

        try {
            await onSubmit(values)
        } catch (error) {
            logger.error('Issue when submitting form.\n', error)
        } finally {
            isLoading.value = false
        }
    }

    const formFetch = $fetch.create({
        onResponseError({ response }) {
            const { _data: data } = response
            handleApiError(data)
        },
    })

    return {
        errors,
        isLoading,
        resetErrors,
        handleSubmit,
        formFetch,
    }
}

function simplifyErrors<
    K extends Record<string, [string, ...string[]] | undefined>,
>(formErrors: K): Record<keyof K, string> {
    const result: Partial<Record<keyof K, string>> = {}
    for (const key in formErrors) {
        result[key] = formErrors[key] ? formErrors[key][0] : ''
    }
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return result as Record<keyof K, string>
}
/* eslint-enable -- ok */
