<script setup lang="ts">
import { io } from 'socket.io-client'

const socket = io()

const isConnected = ref(false)
const transport = ref<string | undefined>(undefined)

if (socket.connected) {
    onConnect()
}

function onConnect() {
    isConnected.value = true
    transport.value = socket.io.engine.transport.name

    socket.io.engine.on('upgrade', (rawTransport) => {
        transport.value = rawTransport.name
    })
}

function onDisconnect() {
    isConnected.value = false
    transport.value = undefined
}

socket.on('connect', onConnect)
socket.on('disconnect', onDisconnect)

onBeforeUnmount(() => {
    socket.off('connect', onConnect)
    socket.off('disconnect', onDisconnect)
})
</script>

<template>
    <div>
        <p>Status: {{ isConnected ? 'connected' : 'disconnected' }}</p>
        <p>Transport: {{ transport !== undefined ? transport : 'N/A' }}</p>
    </div>
</template>
