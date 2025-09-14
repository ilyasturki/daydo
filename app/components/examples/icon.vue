<script lang="ts" setup>
import Icon from '~/components/ui/icon.vue'
import iconAliases from '~/config/icon-aliases'
import { typedObjectKeys } from '~/utils/utils'
import ExampleSection from './components/example-section.vue'

const iconNames = typedObjectKeys(iconAliases)
</script>

<template>
    <ExampleSection name="all_icons">
        <div class="grid grid-cols-4 gap-4 md:grid-cols-6 lg:grid-cols-8">
            <div
                v-for="iconName in iconNames"
                :key="iconName"
                class="flex flex-col items-center gap-2 rounded border-2 border-solid border-black p-3"
            >
                <Icon
                    :name="iconName"
                    size="1.5em"
                />
                <span class="text-center font-mono text-xs">
                    {{ iconName }}
                </span>
            </div>
        </div>
    </ExampleSection>
    <ExampleSection name="sizes">
        <div class="flex items-center gap-4">
            <div class="flex flex-col items-center gap-2">
                <Icon
                    name="check"
                    size="1em"
                />
                <span class="text-xs">1em</span>
            </div>
            <div class="flex flex-col items-center gap-2">
                <Icon name="check" />
                <span class="text-xs">1.3em (default)</span>
            </div>
            <div class="flex flex-col items-center gap-2">
                <Icon
                    name="check"
                    size="2em"
                />
                <span class="text-xs">2em</span>
            </div>
            <div class="flex flex-col items-center gap-2">
                <Icon
                    name="check"
                    size="3em"
                />
                <span class="text-xs">3em</span>
            </div>
        </div>
    </ExampleSection>
</template>
