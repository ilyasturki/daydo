<script lang="ts" setup>
import ExampleSection from '~/components/examples/components/example-section.vue'
import SplitterGroup from '~/components/ui/splitter/splitter-group.vue'
import SplitterHandle from '~/components/ui/splitter/splitter-handle.vue'
import SplitterPanel from '~/components/ui/splitter/splitter-panel.vue'
</script>

<template>
    <ExampleSection name="default">
        <p>Horizontal Splitter</p>
        <SplitterGroup
            direction="horizontal"
            class="!h-100 rounded border"
        >
            <SplitterPanel class="flex items-center justify-center">
                Panel A
            </SplitterPanel>
            <SplitterHandle />
            <SplitterPanel class="flex items-center justify-center">
                Panel B
            </SplitterPanel>
        </SplitterGroup>

        <p>Vertical Splitter</p>
        <SplitterGroup
            direction="vertical"
            class="rounded border"
        >
            <SplitterPanel class="flex items-center justify-center">
                Panel C
            </SplitterPanel>
            <SplitterHandle />
            <SplitterPanel class="flex items-center justify-center">
                Panel D
            </SplitterPanel>
        </SplitterGroup>

        <p>Vertical inside Horizontal Splitter</p>
        <SplitterGroup
            direction="horizontal"
            class="rounded border"
        >
            <SplitterPanel class="flex items-center justify-center">
                Panel E
            </SplitterPanel>
            <SplitterHandle />
            <SplitterPanel>
                <SplitterGroup direction="vertical">
                    <SplitterPanel class="flex items-center justify-center">
                        Panel F
                    </SplitterPanel>
                    <SplitterHandle />
                    <SplitterPanel class="flex items-center justify-center">
                        Panel G
                    </SplitterPanel>
                </SplitterGroup>
            </SplitterPanel>
        </SplitterGroup>
    </ExampleSection>

    <ExampleSection name="panel">
        <SplitterGroup
            direction="horizontal"
            class="!h-100 rounded border"
        >
            <SplitterPanel
                :max-size="50"
                :min-size="20"
                class="flex flex-col items-center justify-center"
            >
                <p>Max Size 50 percent</p>
                <p>Min Size 20 percent</p>
            </SplitterPanel>
            <SplitterHandle />
            <SplitterPanel class="flex items-center justify-center">
                Default Panel
            </SplitterPanel>
        </SplitterGroup>

        <SplitterGroup
            direction="horizontal"
            class="rounded border"
        >
            <SplitterPanel
                :collapsible="true"
                :collapsed-size="0"
                :min-size="35"
                class="flex flex-col items-center justify-center"
            >
                <p>Collapsible Panel</p>
                <small>Min Size 35 percent</small>
                <small>Collapsed Size 0 percent</small>
            </SplitterPanel>
            <SplitterHandle />
            <SplitterPanel class="flex items-center justify-center">
                Default Panel
            </SplitterPanel>
        </SplitterGroup>
    </ExampleSection>

    <ExampleSection name="local-storage">
        <SplitterGroup
            direction="horizontal"
            auto-save-id="example-splitter"
            class="!h-100 rounded border"
        >
            <SplitterPanel class="flex items-center justify-center">
                Panel A
            </SplitterPanel>
            <SplitterHandle />
            <SplitterPanel class="flex items-center justify-center">
                Panel B
            </SplitterPanel>
        </SplitterGroup>
    </ExampleSection>
</template>
