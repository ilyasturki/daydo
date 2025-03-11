<script setup lang="ts">
import type {
    InferInput,
    ObjectSchema,
    SchemaWithPipe,
    BaseSchema,
    BaseIssue,
    PipeItem,
} from 'valibot'

const props = defineProps<{
    schema: ObjectSchema<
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

type FormSchemaData = InferInput<typeof props.schema>

function initFormData() {
    const entries = props.schema.entries
    const initialized: FormSchemaData = {}
    for (const key in entries) {
        initialized[key] = initValueFromType(entries[key].expects)
    }

    return initialized
}

const formData = ref<FormSchemaData>(initFormData())

function handleSubmit() {
    logger.log('Form submitted', formData.value)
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
            />
            <input
                v-else
                v-model="formData[fieldName]"
            />
        </template>

        <UiButton
            type="submit"
            label="Authenticate"
        />
    </form>
</template>
