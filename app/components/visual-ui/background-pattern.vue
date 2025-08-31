<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import type {
    PatternBackgroundMaskVariants,
    PatternBackgroundVariants,
} from './background-pattern-variants'
import {
    patternBackgroundMaskVariants,
    patternBackgroundVariants,
} from './background-pattern-variants'

export interface BackgroundPatternProps {
    class?: HTMLAttributes['class']
    animationDirection?:
        | 'top'
        | 'bottom'
        | 'left'
        | 'right'
        | 'top-left'
        | 'top-right'
        | 'bottom-left'
        | 'bottom-right'
    intent?: PatternBackgroundVariants['intent']
    size?: PatternBackgroundVariants['size']
    mask?: PatternBackgroundMaskVariants['mask']
    speed?: keyof typeof BACKGROUND_PATTERN_SPEED
}

const props = withDefaults(defineProps<BackgroundPatternProps>(), {
    speed: 'medium',
})

defineSlots<{ default: void }>()

const BACKGROUND_PATTERN_SPEED = {
    slow: 50_000,
    medium: 25_000,
    fast: 10_000,
} as const

const durationFormSpeed = computed(
    () => `${BACKGROUND_PATTERN_SPEED[props.speed]}ms`,
)
</script>

<template>
    <div
        :class="
            patternBackgroundVariants({
                intent: props.intent,
                size: props.size,
                class: cn(
                    ` ${props.animationDirection ? `move move-${props.animationDirection}` : ''} `,
                    props.class,
                ),
            })
        "
    >
        <div
            :class="
                patternBackgroundMaskVariants({
                    mask,
                    class: 'pointer-events-none absolute inset-0 flex items-center justify-center',
                })
            "
        ></div>
        <slot />
    </div>
</template>

<style scoped>
@keyframes to-top {
    0% {
        background-position: 0 100%;
    }
    100% {
        background-position: 0 0;
    }
}
@keyframes to-bottom {
    0% {
        background-position: 0 0;
    }
    100% {
        background-position: 0 100%;
    }
}
@keyframes to-right {
    0% {
        background-position: 0 0;
    }
    100% {
        background-position: 100% 0;
    }
}
@keyframes to-left {
    0% {
        background-position: 100% 0;
    }
    100% {
        background-position: 0 0;
    }
}
@keyframes to-top-right {
    0% {
        background-position: 0 100%;
    }
    100% {
        background-position: 100% 0;
    }
}
@keyframes to-top-left {
    0% {
        background-position: 100% 100%;
    }
    100% {
        background-position: 0 0;
    }
}
@keyframes to-bottom-right {
    0% {
        background-position: 0 0;
    }
    100% {
        background-position: 100% 100%;
    }
}
@keyframes to-bottom-left {
    0% {
        background-position: 100% 0;
    }
    100% {
        background-position: 0 100%;
    }
}

.move {
    animation-duration: v-bind(durationFormSpeed);
    animation-timing-function: linear;
    animation-iteration-count: infinite;
}

.move-top {
    animation-name: to-top;
}
.move-bottom {
    animation-name: to-bottom;
}
.move-right {
    animation-name: to-right;
}
.move-left {
    animation-name: to-left;
}
.move-top-right {
    animation-name: to-top-right;
}
.move-top-left {
    animation-name: to-top-left;
}
.move-bottom-right {
    animation-name: to-bottom-right;
}
.move-bottom-left {
    animation-name: to-bottom-left;
}
</style>
