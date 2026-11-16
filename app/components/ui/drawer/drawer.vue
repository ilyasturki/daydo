<script setup lang="ts">
import type { ClassValue } from 'tailwind-variants/lite'
import type { HTMLAttributes } from 'vue'
import { VisuallyHidden } from 'reka-ui'
import {
    DrawerContent,
    DrawerDescription,
    DrawerHandle,
    DrawerOverlay,
    DrawerPortal,
    DrawerRoot,
    DrawerTitle,
    DrawerTrigger,
} from 'vaul-vue'

import Button from '~/components/ui/button/button.vue'
import { drawerVariants } from '~/components/ui/drawer/drawer-variants'

export interface DrawerProps {
    title: string
    description?: string
    isTitleHidden?: boolean
    isDescriptionHidden?: boolean

    triggerLabel?: string
    removeTrigger?: boolean

    nested?: boolean

    class?: ClassValue
    overlayClass?: ClassValue
    bodyClass?: ClassValue
}
const isOpen = defineModel<boolean>('open')
const props = defineProps<DrawerProps>()
const emit = defineEmits<{
    close: []
}>()
defineSlots<{
    default: () => void
    trigger: () => void
    title: () => void
    description: () => void
}>()

const {
    overlay,
    content,
    body,
    handle,
    header,
    title: titleVariant,
    description: descriptionVariant,
} = drawerVariants()
</script>

<template>
    <!-- vaul-vue is not SSR-safe; render client-side only -->
    <ClientOnly>
        <DrawerRoot
            v-model:open="isOpen"
            :should-scale-background="false"
            :nested="props.nested"
            @close="emit('close')"
        >
            <DrawerTrigger
                v-if="props.removeTrigger !== true"
                :as-child="true"
            >
                <slot name="trigger">
                    <Button>
                        {{ props.triggerLabel }}
                    </Button>
                </slot>
            </DrawerTrigger>

            <DrawerPortal>
                <DrawerOverlay
                    :class="
                        overlay({
                            class: props.overlayClass,
                        })
                    "
                />
                <DrawerContent
                    :class="
                        content({
                            class: props.class,
                        })
                    "
                >
                    <DrawerHandle :class="handle()" />

                    <div
                        :class="
                            body({
                                class: props.bodyClass,
                            })
                        "
                    >
                        <header :class="header()">
                            <VisuallyHidden
                                v-if="props.isTitleHidden"
                                :as-child="true"
                            >
                                <DrawerTitle :class="titleVariant()">
                                    <slot name="title">
                                        {{ props.title }}
                                    </slot>
                                </DrawerTitle>
                            </VisuallyHidden>
                            <DrawerTitle
                                v-else
                                :class="titleVariant()"
                            >
                                <slot name="title">
                                    {{ props.title }}
                                </slot>
                            </DrawerTitle>

                            <VisuallyHidden
                                v-if="props.isDescriptionHidden"
                                :as-child="true"
                            >
                                <DrawerDescription
                                    v-if="props.description"
                                    :class="descriptionVariant()"
                                >
                                    <slot name="description">
                                        {{ props.description }}
                                    </slot>
                                </DrawerDescription>
                            </VisuallyHidden>
                            <DrawerDescription
                                v-else
                                :class="descriptionVariant()"
                            >
                                <slot name="description">
                                    {{ props.description }}
                                </slot>
                            </DrawerDescription>
                        </header>

                        <slot />
                    </div>
                </DrawerContent>
            </DrawerPortal>
        </DrawerRoot>
    </ClientOnly>
</template>
