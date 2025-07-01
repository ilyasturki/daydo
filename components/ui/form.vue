<script
    setup
    lang="ts"
    generic="
        Schema extends
            | StrictObjectSchema<ObjectEntries, undefined>
            | ObjectSchema<ObjectEntries, undefined>
    "
>
import { flatten, safeParse } from 'valibot'
import type {
    InferInput,
    ObjectSchema,
    ObjectEntries,
    StrictObjectSchema,
} from 'valibot'

type FormSchemaData = InferInput<Schema>

const errors = defineModel<FormErrors>('errors', { required: true })
const props = defineProps<{
    schema: Schema
    submitLabel: string
    // errors?: FormErrors
    initialValues?: Partial<FormSchemaData>
    loading?: boolean
}>()

const emit = defineEmits<{
    submit: [values: FormSchemaData]
    update: [values: FormSchemaData]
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

function errorField(field: string) {
    return formErrors.value[field] || errors.value?.fields?.[field] || undefined
}

function resetErrorField(field: string) {
    const { [field]: _removedClient, ...clientFields } = formErrors.value
    formErrors.value = clientFields

    const { [field]: _removedServer, ...serverFields } = errors.value.fields
    errors.value.fields = serverFields
}

function onUpdateInput(fieldName: string) {
    resetErrorField(fieldName)
    emit('update', formData.value)
}
</script>

<template>
    <form
        novalidate
        class="flex flex-col items-center gap-15"
        @submit.prevent="handleSubmit"
    >
        <div class="flex w-full flex-col gap-4">
            <template
                v-for="[fieldName, fieldSchema] in schemaEntries"
                :key="fieldName"
            >
                <UiInputTextField
                    v-if="typeof formData[fieldName] === 'string'"
                    v-model="formData[fieldName]"
                    :name="fieldName"
                    :schema-entry="fieldSchema"
                    :error-message="errorField(fieldName)"
                    class="w-full"
                    @update:model-value="() => onUpdateInput(fieldName)"
                />
                <input
                    v-else
                    v-model="formData[fieldName]"
                    @update:model-value="() => onUpdateInput(fieldName)"
                />
            </template>
            <div class="hidden">
                <slot name="hidden" />
            </div>
        </div>

        <div class="flex flex-col items-center gap-3">
            <UiText
                v-if="errors?.global"
                intent="error"
            >
                <UiIcon name="alert" />
                <span>{{ errors.global }}</span>
            </UiText>

            <UiButton
                type="submit"
                intent="primary"
                icon="line-md:arrow-right"
                icon-position="end"
                :loading="props.loading"
            >
                {{ submitLabel }}
            </UiButton>

            <slot name="extra-submit" />
        </div>
    </form>
</template>
