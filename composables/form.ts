import { flatten } from 'valibot'

export const useForm = <T>(onSubmit: (x: T) => Promise<void>) => {
    const errors = ref<FormErrors>({ global: undefined, fields: {} })

    function resetErrors() {
        errors.value = { global: undefined, fields: {} }
    }

    function simplifyErrors<
        T extends Record<string, [string, ...string[]] | undefined>,
    >(errors: T): Record<keyof T, string> {
        const result = {} as Record<keyof T, string>
        for (const key in errors) {
            result[key] = errors[key] ? errors[key][0] : ''
        }
        return result
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    function handleApiError(responseData: any) {
        if (responseData.issues === undefined) {
            errors.value.global = responseData.message
            return
        }

        const flatErrors = flatten(responseData.issues)
        // logger.debug('flatErrors', flatErrors.nested)

        const errorMessage = responseData.message

        if (flatErrors.nested === undefined) {
            errors.value.global = errorMessage
            return
        }

        errors.value.fields = simplifyErrors(flatErrors.nested)

        // logger.debug('objectError.value', objectError.value)
        const isSameError = Object.values(errors.value.fields).some(
            (value) => value === errorMessage,
        )

        // logger.debug('isSameError', isSameError)
        if (isSameError) {
            errors.value.global = errorMessage
        }
    }

    async function handleSubmit(values: T) {
        resetErrors()

        try {
            await onSubmit(values)
        } catch (error) {
            logger.error('Issue when submitting form.\n', error)
            return
        }
    }

    const formFetch = $fetch.create({
        onResponseError({ response }) {
            handleApiError(response._data)
        },
    })

    return {
        errors,
        resetErrors,
        handleSubmit,
        formFetch,
    }
}
