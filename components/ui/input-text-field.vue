<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<script
    setup
    lang="ts"
    generic="Schema extends BaseSchema<unknown, unknown, BaseIssue<unknown>>"
>
import type { BaseSchema, BaseIssue } from 'valibot'
import { useChangeCase } from '@vueuse/integrations/useChangeCase'

const model = defineModel<string>({ required: true })
const props = defineProps<{
    name: string
    schemaEntry: Schema
    errorMessage?: string
}>()

logger.debug('schemaEntry', props.schemaEntry)

const capitalName = useChangeCase(props.name, 'capitalCase')

const pipe = computed(() => {
    const entry = props.schemaEntry as any
    if (entry.pipe !== undefined) {
        return entry.pipe
    }
    return undefined
})

function isItemRequired(item: any) {
    return (
        item.type === 'non_empty'
        || (item.type === 'min_length' && item.requirement > 0)
    )
}

const hasRequiredItem = computed(() => {
    return (
        pipe.value?.some((item: any) => {
            const itemRequired = isItemRequired(item)
            const nestedRequired = item.pipe?.some(isItemRequired) ?? false

            return itemRequired || nestedRequired
        }) ?? false
    )
})

const isReadonly = computed(() =>
    pipe.value?.some((item: any) => item.type === 'readonly'),
)

const metadataPipe = computed(() =>
    pipe.value?.find((item: any) => item.kind === 'metadata'),
)

const type = computed(() => metadataPipe.value?.metadata?.type || 'text')
const autocomplete = computed(
    () => metadataPipe.value?.metadata?.autocomplete || 'off',
)

// ERROR HANDLING
const uniqueId = useId()
const id = `${props.name}-${uniqueId}`
const errorId = `${props.name}-error-${uniqueId}`

const isInvalid = computed(() => !!props.errorMessage)
const ariaDescribedBy = computed(() => (isInvalid.value ? errorId : undefined))
</script>

<template>
    <div class="flex flex-col gap-3">
        <div class="relative">
            <UiInputText
                :id="id"
                v-model="model"
                :name="props.name"
                :type="type"
                :autocomplete="autocomplete"
                placeholder=" "
                :required="hasRequiredItem"
                :readonly="isReadonly"
                :aria-invalid="isInvalid"
                :aria-describedby="ariaDescribedBy"
                size="large"
                class="peer pt-4"
            />
            <UiText
                as="label"
                :for="id"
                variant="placeholder"
                class="absolute start-1 top-2 origin-[0] -translate-y-2 scale-70 px-3 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-2 peer-focus:scale-70"
                >{{ capitalName }}</UiText
            >
        </div>

        <UiText
            v-show="props.errorMessage"
            :id="errorId"
            variant="error"
            class="flex items-center gap-1"
        >
            <Icon name="line-md:alert-circle-loop" />
            {{ props.errorMessage }}
        </UiText>
    </div>
</template>
