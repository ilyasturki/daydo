import { describe, expect, it } from 'vitest'
import { mockComponent } from '@nuxt/test-utils/runtime'
import { mount } from '@vue/test-utils'

import Button from '~/components/ui/button/button.vue'

mockComponent('NuxtIcon', {
    props: {
        name: String,
        size: String,
        mode: String,
    },
    template: '<svg data-testid="mock-icon"></svg>',
})

describe('button component', () => {
    it('button label and default capabilities', () => {
        const button = mount(Button, {
            slots: {
                default: 'Click me',
            },
        })

        expect(button.text()).toBe('Click me')
        expect(button.element.tagName).toBe('BUTTON')
        expect(button.attributes('type')).toBe('button')
    })

    it('loading state disabled', async () => {
        const button = mount(Button, {
            props: { loading: true },
            slots: { default: 'Loading' },
        })

        expect(button.attributes('disabled')).toBe('')
        await button.trigger('click')
        expect(button.emitted('click')).toBeFalsy()
    })

    it('applies correct button type', () => {
        const wrapper = mount(Button, {
            props: { type: 'submit' },
            slots: { default: 'Submit' },
        })

        expect(wrapper.attributes('type')).toBe('submit')
    })

    it('emits click event', async () => {
        const wrapper = mount(Button, {
            slots: { default: 'Click me' },
        })

        await wrapper.trigger('click')
        expect(wrapper.emitted('click')).toBeTruthy()
    })
})
