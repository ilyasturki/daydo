<script
    setup
    lang="ts"
    generic="
        Schema extends
            | StrictObjectSchema<ObjectEntries, undefined>
            | ObjectSchema<ObjectEntries, undefined>
    "
>
import type {
    InferInput,
    ObjectEntries,
    ObjectSchema,
    StrictObjectSchema,
} from 'valibot'
import { flatten, safeParse } from 'valibot'

import { logger } from '~~/shared/utils/logger'
import Button from '~/components/ui/button/button.vue'
import Icon from '~/components/ui/icon.vue'
import InputField from '~/components/ui/input/input-field.vue'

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
defineSlots<
    {
        default: () => void
        'hidden-fields-start': () => void
        'hidden-fields': () => void
        'extra-submit': () => void
    } & Record<`${keyof Schema['entries'] & string}-action`, () => void>
>()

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
    const { entries } = props.schema
    const initialized: Record<string, unknown> = {}
    for (const key in entries) {
        const defaultValue = props.initialValues?.[key]
        if (defaultValue !== undefined) {
            initialized[key] = defaultValue
            continue
        }
        initialized[key] = initValueFromType(entries[key]?.expects ?? 'string')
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
            <div class="hidden">
                <slot name="hidden-fields-start" />
            </div>
            <template
                v-for="[fieldName, fieldSchema] in schemaEntries"
                :key="fieldName"
            >
                <InputField
                    v-if="typeof formData[fieldName] === 'string'"
                    v-model="formData[fieldName]"
                    :name="fieldName"
                    :schema-entry="fieldSchema"
                    :error-message="errorField(fieldName)"
                    class="w-full"
                    @update:model-value="onUpdateInput(fieldName)"
                >
                    <template #action>
                        <slot
                            :name="`${fieldName as keyof Schema['entries'] & string}-action`"
                        />
                    </template>
                </InputField>
                <input
                    v-else
                    v-model="formData[fieldName]"
                    @update:model-value="onUpdateInput(fieldName)"
                />
            </template>
            <div class="hidden">
                <slot name="hidden-fields" />
            </div>
        </div>

        <div class="flex flex-col items-center gap-3">
            <p
                v-if="errors?.global"
                class="text-sm text-destructive-foreground"
            >
                <Icon
                    name="alert"
                    class="mr-1 inline-block size-5"
                />
                {{ errors.global }}
            </p>

            <Button
                type="submit"
                intent="primary"
                icon="arrow-right"
                icon-position="end"
                :loading="props.loading"
            >
                {{ submitLabel }}
            </Button>

            <slot name="extra-submit" />
        </div>
    </form>
</template>
