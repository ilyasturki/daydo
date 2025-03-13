<script
    setup
    lang="ts"
    generic="Schema extends ObjectSchema<ObjectEntries, undefined>"
>
import { flatten, safeParse } from 'valibot'
import type { InferInput, ObjectSchema, ObjectEntries } from 'valibot'

type FormSchemaData = InferInput<Schema>

const props = withDefaults(
    defineProps<{
        schema: Schema
        submitLabel: string
        globalError?: string
        errors?: Record<string, string>
        initialValues?: Partial<FormSchemaData>
        fakePasswordInput?: boolean
    }>(),
    {
        // For single email autocompletion to work
        fakePasswordInput: false,
    },
)

const emit = defineEmits<{
    submit: [values: FormSchemaData]
}>()

// For parsing the schema.entries object
const schemaEntries = computed(() => Object.entries(props.schema.entries))

function initValueFromType(expects: string) {
    switch (expects) {
        case 'string':
            return ''
        case 'number':
            return 0
        default:
            return ''
    }
}

function initFormData() {
    const entries = props.schema.entries
    const initialized: Record<string, unknown> = {}
    for (const key in entries) {
        const defaultValue = props.initialValues?.[key]
        if (defaultValue !== undefined) {
            initialized[key] = defaultValue
            continue
        }
        initialized[key] = initValueFromType(entries[key].expects)
    }

    return initialized
}

function initFormErrors() {
    const initialized: Record<string, unknown> = {}
    for (const key in props.schema.entries) {
        initialized[key] = undefined
    }
    return initialized
}

const formData = ref<FormSchemaData>(initFormData())
const formErrors = ref<FormSchemaData>(initFormErrors())

function takeFirstValues<
    T extends Record<string, [string, ...string[]] | undefined>,
>(obj: T): { [K in keyof T]: string } {
    const result = {} as { [K in keyof T]: string }

    for (const key in obj) {
        result[key] = obj[key] ? obj[key][0] : 'Unknown error'
    }

    return result
}

function handleSubmit() {
    formErrors.value = initFormErrors()

    const result = safeParse(props.schema, formData.value)
    if (result.success) {
        emit('submit', formData.value)
        return
    }

    const errorObj = flatten<typeof props.schema>(result.issues).nested
    if (!errorObj) {
        logger.error('Unknown form errors', result.issues)
        return
    }

    formErrors.value = takeFirstValues(errorObj)
}

function serverError(field: string) {
    return props.errors?.[field] || ''
}
</script>

<template>
    <form
        novalidate
        @submit.prevent="handleSubmit"
    >
        <template
            v-for="[fieldName, fieldSchema] in schemaEntries"
            :key="fieldName"
        >
            <UiInputTextField
                v-if="typeof formData[fieldName] === 'string'"
                v-model="formData[fieldName]"
                :name="fieldName"
                :schema-entry="fieldSchema"
                :error-message="formErrors[fieldName] || serverError(fieldName)"
            />
            <input
                v-else
                v-model="formData[fieldName]"
            />
        </template>

        <input
            v-if="props.fakePasswordInput"
            v-show="false"
            type="password"
            autocomplete="current-password"
        />

        <UiText
            v-if="props.globalError"
            variant="caption"
            class="text-red-500"
        >
            {{ props.globalError }}
        </UiText>

        <UiButton
            type="submit"
            :label="submitLabel"
        />
    </form>
</template>
