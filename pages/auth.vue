<script lang="ts" setup>
import * as v from 'valibot'

definePageMeta({
    redirectToHomeIfAuth: true,
})

enum Type {
    Auth,
    SignUp = 201,
    SignIn = 202,
}

const EmailSchema = v.pipe(
    v.string('Your email must be a string.'),
    v.nonEmpty('Please enter your email.'),
    v.email('The email address is badly formatted.'),
)
const AuthenticationSchema = v.object({
    email: EmailSchema,
    password: v.pipe(
        v.string('Your password must be a string.'),
        v.minLength(8, 'Your password must have 8 characters or more.'),
    ),
})

const type = ref<Type>(Type.Auth)
const email = ref('yassoilyas0@gmail.com')
const password = ref('')
const errors = ref({
    email: '',
    password: '',
})
function clearErrors() {
    errors.value = {
        email: '',
        password: '',
    }
}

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
    clearErrors()
    const result = v.safeParse(EmailSchema, email.value)
    if (!result.success) {
        errors.value.email = result.issues[0].message
        return
    }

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
    clearErrors()
    const result = v.safeParse(AuthenticationSchema, {
        email: email.value,
        password: password.value,
    })
    if (!result.success) {
        console.error('result', result.issues)
        return
    }

    const data = await $fetch('/api/auth/sign-up', {
        method: 'POST',
        body: { email: email.value, password: password.value },
    })
    log('creating', data)
    // navigateTo('/')
}
async function signIn(event: Event) {
    clearErrors()
    const submitter = (event as SubmitEvent).submitter as HTMLButtonElement
    const value = submitter.value

    if (value == 'email-sign-in') {
        log('email-sign-in', submitter.value)
    } else if (value == 'password-sign-in') {
        const result = v.safeParse(AuthenticationSchema, {
            email: email.value,
            password: password.value,
        })
        if (!result.success) {
            console.error('result', result.issues)
            return
        }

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
        <p>{{ errors.email }}</p>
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
        <p>{{ errors.email }}</p>
        <input
            type="password"
            v-model="password"
            placeholder="Password"
        />
        <p>{{ errors.password }}</p>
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
        <p>{{ errors.email }}</p>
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
        <p>{{ errors.password }}</p>
        <button
            type="submit"
            value="password-sign-in"
        >
            Sign In With Password
        </button>
    </form>
</template>
