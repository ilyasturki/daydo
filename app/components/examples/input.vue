<script lang="ts" setup>
import { inputVariants } from '~/components/ui/input/input-variants'
import { capitalCase, constantCase } from 'change-case'

import ExampleSection from './components/example-section.vue'

const value = ref('')
const undefinedDefaultValue = ref(undefined)
const email = ref('test@example.com')
// const password = ref('PASSWORD')

const textarea = ref(
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?',
)
const isTextareaAutoResized = ref(false)
</script>

<template>
    <ExampleSection name="values">
        <UiText>"{{ value }}"</UiText>
        <UiText>"{{ undefinedDefaultValue ?? 'undefined' }}"</UiText>
        <UiText>"{{ email }}"</UiText>
    </ExampleSection>

    <ExampleSection name="default">
        <UiInputText
            v-model="value"
            :name="undefined"
            placeholder="Enter text here"
        />

        <UiInputText
            v-model="undefinedDefaultValue"
            :name="undefined"
            placeholder="Undefined default value"
        />

        <UiInputText
            v-model="email"
            name="test-email"
            type="email"
            placeholder="Email input"
            autocomplete="nope"
        />

        <!-- 
        <UiInputText
            v-model="password"
            name=""
            type="password"
            placeholder="Password input"
            autocomplete="nope"
        />
        -->
    </ExampleSection>

    <ExampleSection name="attributes">
        <UiInputText
            v-model="value"
            :name="undefined"
            placeholder="Required input"
            required
        />
        <UiInputText
            v-model="value"
            :name="undefined"
            placeholder="Readonly input"
            readonly
        />
        <UiInputText
            v-model="value"
            :name="undefined"
            placeholder="Disabled input"
            disabled
        />
        <UiInputText
            v-model="value"
            :name="undefined"
            placeholder="Invalid input"
            aria-invalid="true"
        />
    </ExampleSection>

    <ExampleSection name="intent">
        <UiInputText
            v-for="intent in typedObjectKeys(inputVariants.variants.intent)"
            :key="intent"
            v-model="value"
            :name="undefined"
            :placeholder="`${capitalCase(intent)} input`"
            :intent="intent"
        />
    </ExampleSection>

    <ExampleSection name="types">
        <UiPinInput :name="undefined" />

        <div class="flex w-full flex-col gap-2">
            <div class="flex w-full items-center gap-3">
                <UiSwitch
                    id="auto-resize-switch"
                    v-model="isTextareaAutoResized"
                />
                <UiLabel
                    for="auto-resize-switch"
                    size="sm"
                >
                    Is auto-resize enabled ?
                </UiLabel>
            </div>
            <UiTextarea
                v-model="textarea"
                :name="undefined"
                placeholder="Textarea"
                :auto-resize="isTextareaAutoResized"
                :spellcheck="false"
            />
        </div>
    </ExampleSection>

    <ExampleSection name="sizes">
        <UiInputText
            v-for="size in typedObjectKeys(inputVariants.variants.size)"
            :key="size"
            v-model="value"
            :name="undefined"
            :placeholder="`${constantCase(size)} input`"
            :size="size"
        />
    </ExampleSection>

    <ExampleSection name="width">
        <UiInputText
            v-model="value"
            :name="undefined"
            placeholder="Full width input"
            class="w-full"
        />
    </ExampleSection>
</template>
