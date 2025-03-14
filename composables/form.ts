import { flatten } from 'valibot'

export const useForm = <T>(onSubmit: (x: T) => Promise<void>) => {
    const globalError = ref<string | undefined>(undefined)
    const objectError = ref<Record<string, string> | undefined>(undefined)
    function resetError() {
        globalError.value = undefined
        objectError.value = undefined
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
        // logger.debug('responseData', responseData)

        if (responseData.issues === undefined) {
            globalError.value = responseData.message
            return
        }

        const flatErrors = flatten(responseData.issues)
        // logger.debug('flatErrors', flatErrors.nested)

        const errorMessage = responseData.message

        if (flatErrors.nested === undefined) {
            globalError.value = errorMessage
            return
        }

        objectError.value = simplifyErrors(flatErrors.nested)

        // logger.debug('objectError.value', objectError.value)
        const isSameError = Object.values(objectError.value).some(
            (value) => value === errorMessage,
        )

        // logger.debug('isSameError', isSameError)
        if (isSameError) {
            globalError.value = errorMessage
        }
    }

    async function handleSubmit(values: T) {
        resetError()

        try {
            await onSubmit(values)
        } catch {
            logger.error('error submitting form')
            return
        }
    }

    return {
        globalError,
        objectError,
        handleSubmit,
        handleApiError,
    }
}
