<!-- eslint-disable ts/no-explicit-any -->
<script
    setup
    lang="ts"
    generic="Schema extends BaseSchema<unknown, unknown, BaseIssue<unknown>>"
>
import type { BaseIssue, BaseSchema } from 'valibot'
import { useChangeCase } from '@vueuse/integrations/useChangeCase'

import type { InputProps } from './input-text.vue'
import Button from '~/components/ui/button/button.vue'
import Icon from '~/components/ui/icon.vue'
import Text from '~/components/ui/text/text.vue'
import InputText from './input-text.vue'

const model = defineModel<string>({ required: true })
const props = defineProps<{
    name: string
    schemaEntry: Schema
    errorMessage?: string
    intent?: InputProps['intent']
}>()

defineSlots<{ action: void }>()

const capitalName = useChangeCase(props.name, 'capitalCase')

const pipe = computed(() => {
    const entry = props.schemaEntry as any
    if (entry.pipe !== undefined) {
        return entry.pipe
    }

    return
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
            const nestedRequired =
                item.pipe?.some((element: any) => isItemRequired(element))
                ?? false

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

const isInvalid = computed(() => Boolean(props.errorMessage))
const ariaDescribedBy = computed(() => (isInvalid.value ? errorId : undefined))

// Password visibility toggle
const showPassword = ref(false)
const isPasswordField = computed(() => type.value === 'password')
const actualType = computed(() => {
    if (isPasswordField.value) {
        return showPassword.value ? 'text' : 'password'
    }
    return type.value
})

function togglePasswordVisibility() {
    showPassword.value = !showPassword.value
}
</script>

<template>
    <div class="flex flex-col gap-3">
        <div class="relative">
            <InputText
                :id="id"
                v-model="model"
                :name="props.name"
                :type="actualType"
                :autocomplete="autocomplete"
                placeholder=" "
                :required="hasRequiredItem"
                :readonly="isReadonly"
                :aria-invalid="isInvalid"
                :aria-describedby="ariaDescribedBy"
                :intent="props.intent"
                size="lg"
                class="peer w-full pt-4"
                :class="[isPasswordField ? 'pr-12' : '']"
            />
            <Text
                :as-child="true"
                intent="muted"
                class="absolute start-1 top-2 origin-[0] -translate-y-2 scale-70 px-3 transition-all select-none peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-2 peer-focus:scale-70"
            >
                <label :for="id">{{ capitalName }}</label>
            </Text>

            <Button
                v-if="isPasswordField"
                intent="ghost"
                class="absolute top-1/2 right-3 -translate-y-1/2"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="() => togglePasswordVisibility()"
            >
                <Icon
                    :name="showPassword ? 'ph:eye-slash' : 'ph:eye'"
                    class="size-4"
                />
            </Button>
        </div>

        <div class="flex items-center justify-between">
            <p
                v-show="props.errorMessage"
                :id="errorId"
                class="text-red inline-flex items-center gap-1 text-sm"
            >
                <Icon name="alert" />
                {{ props.errorMessage }}
            </p>

            <div class="ml-auto">
                <slot name="action" />
            </div>
        </div>
    </div>
</template>
