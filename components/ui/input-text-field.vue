<script setup lang="ts">
import type {
    BaseSchema,
    BaseIssue,
    SchemaWithPipe,
    MetadataAction,
    PipeItem,
} from 'valibot'
import { useChangeCase } from '@vueuse/integrations/useChangeCase'

const model = defineModel<string>({ required: true })
const props = defineProps<{
    name: string
    schemaEntry: SchemaWithPipe<
        [
            BaseSchema<unknown, unknown, BaseIssue<unknown>>,
            ...PipeItem<unknown, unknown, BaseIssue<unknown>>[],
        ]
    >
    errorMessage?: string
}>()

const capitalName = useChangeCase(props.name, 'capitalCase')

const isRequired = computed(() =>
    props.schemaEntry.pipe.some((item) => item.type === 'non_empty'),
)
const type = computed(
    () =>
        props.schemaEntry.pipe.find(
            (item) => item.type === 'email' || item.type === 'number',
        )?.type,
)
const metadataPipe = computed(
    () =>
        props.schemaEntry.pipe.find(
            (item) => item.kind === 'metadata',
            // Obliger de mettre as, car BaseMetadata ne contient pas de propriété metadata
        ) as MetadataAction<string, Record<string, string | undefined>>,
)
const autocomplete = computed(() => metadataPipe.value.metadata.autocomplete)

// ERROR HANDLING
const uniqueId = useId()
const id = `${props.name}-${uniqueId}`
const errorId = `${props.name}-error-${uniqueId}`

const isInvalid = computed(() => !!props.errorMessage)
const ariaDescribedBy = computed(() => (isInvalid.value ? errorId : undefined))
</script>

<template>
    <div>
        <Label :for="id">{{ capitalName }}</Label>
        <UiInputText
            :id="id"
            v-model="model"
            :name="props.name"
            :type="type"
            :placeholder="capitalName"
            :autocomplete="autocomplete"
            :required="isRequired"
            :aria-invalid="isInvalid"
            :aria-describedby="ariaDescribedBy"
        />
        <UiText
            v-if="props.errorMessage"
            :id="errorId"
            variant="caption"
            class="text-red-500"
        >
            {{ props.errorMessage }}
        </UiText>
    </div>
</template>
