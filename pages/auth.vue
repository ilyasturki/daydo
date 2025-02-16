<script lang="ts" setup>
definePageMeta({
    redirectToHomeIfAuth: true,
})

enum Type {
    Auth,
    SignUp = 201,
    SignIn = 202,
}

const type = ref<Type>(Type.Auth)
const email = ref('')
const password = ref('')

const title = computed(() => {
    switch (type.value) {
        case Type.Auth:
            return 'Authentication'
        case Type.SignUp:
            return 'Sign Up'
        case Type.SignIn:
            return 'Sign In'
    }
})

async function auth() {
    const { _data, status } = await $fetch.raw('/api/auth/auth', {
        method: 'POST',
        body: { email: email.value },
    })
    log('auth', _data, status)
    if (status === Type.SignUp) {
        type.value = Type.SignUp
    } else if (status === Type.SignIn) {
        type.value = Type.SignIn
    } else {
        console.error('Status not recognised', _data, status)
    }
}
async function signUp() {
    const data = await $fetch('/api/auth/sign-up', {
        method: 'POST',
        body: { email: email.value, password: password.value },
    })
    log('creating', data)
    // navigateTo('/')
}
async function signIn(event: Event) {
    const submitter = (event as SubmitEvent).submitter as HTMLButtonElement
    const value = submitter.value

    if (value == 'email-sign-in') {
        log('email-sign-in', submitter.value)
    } else if (value == 'password-sign-in') {
        log('password-sign-in', submitter.value)
        const data = await $fetch('/api/auth/sign-in-password', {
            method: 'POST',
            body: { email: email.value, password: password.value },
            onResponseError: (error) => {
                console.error('error sign-in-password', error)
            },
        }).catch(() => {})
        console.log('sign-in-password', data)
    } else {
        console.error('Submit Value not recognised', value)
    }
    // const data = await $fetch('/api/auth/sign-in', {
    //     method: 'POST',
    //     body: { email: email.value, password: password.value },
    // })
    // log('creating', data)
    // navigateTo('/')
}
</script>
<template>
    <a href="/">Home</a>

    <h1>{{ title }}</h1>
    <form
        v-if="type == Type.Auth"
        @submit.prevent="auth"
    >
        <input
            type="email"
            v-model="email"
            placeholder="Email"
        />
        <button type="submit">Authentication</button>
    </form>
    <form
        v-else-if="type == Type.SignUp"
        @submit.prevent="signUp"
    >
        <input
            type="email"
            v-model="email"
            placeholder="Email"
        />
        <input
            type="password"
            v-model="password"
            placeholder="Password"
        />
        <button type="submit">Sign Up</button>
    </form>
    <form
        v-else-if="type == Type.SignIn"
        @submit.prevent="signIn"
    >
        <input
            type="email"
            v-model="email"
            placeholder="Email"
        />
        <button
            type="submit"
            value="email-sign-in"
        >
            Sign In With Email
        </button>
        <input
            type="password"
            v-model="password"
            placeholder="Password"
        />
        <button
            type="submit"
            value="password-sign-in"
        >
            Sign In With Password
        </button>
    </form>
</template>
