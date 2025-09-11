<script setup lang="ts">
import type { TaskSelect, TaskUpdate } from '~~/shared/types/database/task'
import Task from '~/components/task.vue'
import Button from '~/components/ui/button/button.vue'
import Drawer from '~/components/ui/drawer/drawer.vue'

const props = defineProps<{
    overdueTasks: TaskSelect[]
}>()
const emit = defineEmits<{
    remove: [id: string]
    update: [id: string, task: TaskUpdate]
}>()
const totalTasks = computed(() => props.overdueTasks.length)
</script>

<template>
    <Drawer
        :title="`${totalTasks} overdue tasks`"
        description="Tasks that are past their due date"
        :is-title-hidden="true"
        :is-description-hidden="true"
        body-class="p-0"
    >
        <template #trigger>
            <Button
                icon="alert"
                icon-position="end"
                intent="destructive"
                class="w-full"
            >
                {{ totalTasks }} overdue tasks
            </Button>
        </template>

        <ul
            v-auto-animate="{ duration: 100, easing: 'ease-out' }"
            class="flex max-h-[70vh] flex-col items-center gap-5 overflow-y-scroll px-[6px] pb-[9px]"
        >
            <Task
                v-for="task in props.overdueTasks"
                :key="task.id"
                :task="task"
                intent="pending"
                class="w-full sm:w-lg"
                @update="(t) => emit('update', task.id, t)"
                @remove="() => emit('remove', task.id)"
            />
        </ul>
    </Drawer>
</template>
