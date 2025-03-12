<script
    setup
    lang="ts"
    generic="
        Schema extends ObjectSchema<
            {
                [key: string]: SchemaWithPipe<
                    [
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        BaseSchema<any, unknown, BaseIssue<unknown>>,
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        ...PipeItem<any, unknown, BaseIssue<unknown>>[],
                    ]
                >
            },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            any
        >
    "
>
import { flatten, safeParse } from 'valibot'
import type {
    InferInput,
    ObjectSchema,
    SchemaWithPipe,
    BaseSchema,
    BaseIssue,
    PipeItem,
} from 'valibot'

type FormSchemaData = InferInput<Schema>

const props = defineProps<{
    schema: Schema
    submitLabel: string
    defaultValues?: Partial<FormSchemaData>
}>()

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
        const defaultValue = props.defaultValues?.[key]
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
                :error-message="formErrors[fieldName]"
            />
            <input
                v-else
                v-model="formData[fieldName]"
            />
        </template>

        <UiButton
            type="submit"
            :label="submitLabel"
        />
    </form>
</template>
