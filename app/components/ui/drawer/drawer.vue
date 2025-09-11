<script setup lang="ts">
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
    disableTrigger?: boolean

    class?: HTMLAttributes['class']
    bodyClass?: HTMLAttributes['class']
}
const props = defineProps<DrawerProps>()
defineSlots<{
    default: void
    trigger: void
    title: void
    description: void
}>()

const { overlay, content, body, handle, header, title, description } =
    drawerVariants()
</script>

<template>
    <DrawerRoot :should-scale-background="true">
        <DrawerTrigger
            v-if="props.disableTrigger !== true"
            :as-child="true"
        >
            <slot name="trigger">
                <Button>
                    {{ props.triggerLabel }}
                </Button>
            </slot>
        </DrawerTrigger>

        <DrawerPortal>
            <DrawerOverlay :class="overlay()" />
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
                            <DrawerTitle :class="title()">
                                <slot name="title">
                                    {{ props.title }}
                                </slot>
                            </DrawerTitle>
                        </VisuallyHidden>
                        <DrawerTitle
                            v-else
                            :class="title()"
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
                                :class="description()"
                            >
                                <slot name="description">
                                    {{ props.description }}
                                </slot>
                            </DrawerDescription>
                        </VisuallyHidden>
                        <DrawerDescription
                            v-else
                            :class="description()"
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
</template>
