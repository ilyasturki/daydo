<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

import ArticleLastUpdated from '~/components/article-last-updated.vue'

definePageMeta({
    layout: 'article',
})

useSeoMeta({
    title: 'Terms of Service',
    ogTitle: 'Terms of Service',
    description:
        'Read the terms and conditions for using Daydo, our task management application.',
    ogDescription:
        'Read the terms and conditions for using Daydo, our task management application.',
    robots: 'index, follow',
    keywords:
        'terms of service, user agreement, terms and conditions, task management',
})

const lastUpdated = Temporal.PlainDate.from({
    year: 2025,
    month: 7,
    day: 2,
})
</script>

<template>
    <h1>Terms of Service</h1>

    <ArticleLastUpdated :date="lastUpdated" />

    <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
            By accessing and using DayDo ("the Service"), you accept and agree
            to be bound by the terms and provision of this agreement. If you do
            not agree to abide by the above, please do not use this service.
        </p>
    </section>

    <section>
        <h2>2. Description of Service</h2>
        <p>
            DayDo is a task management application that allows users to create,
            organize, and track their daily tasks. The Service includes:
        </p>
        <ul>
            <li>Task creation and management</li>
            <li>Real-time synchronization across devices</li>
            <li>Priority and status tracking</li>
            <li>Date-based organization</li>
            <li>User account management</li>
        </ul>
    </section>

    <section>
        <h2>3. User Accounts</h2>

        <h3>Account Creation</h3>
        <p>
            To use the Service, you must create an account by providing a valid
            email address and creating a password. You are responsible for
            maintaining the confidentiality of your account credentials.
        </p>

        <h3>Account Responsibilities</h3>
        <p>You agree to:</p>
        <ul>
            <li>Provide accurate and complete information</li>
            <li>Keep your account information up to date</li>
            <li>Maintain the security of your password</li>
            <li>Notify us immediately of any unauthorized access</li>
            <li>Accept responsibility for all activities under your account</li>
        </ul>
    </section>

    <section>
        <h2>4. Acceptable Use</h2>

        <h3>Permitted Use</h3>
        <p>
            You may use the Service for personal task management and
            organization purposes in accordance with these terms.
        </p>

        <h3>Prohibited Activities</h3>
        <p>You agree not to:</p>
        <ul>
            <li>Use the Service for any illegal or unauthorized purpose</li>
            <li>Violate any laws in your jurisdiction</li>
            <li>Transmit malicious code or harmful content</li>
            <li>Attempt to gain unauthorized access to the Service</li>
            <li>Interfere with or disrupt the Service</li>
            <li>Create multiple accounts to circumvent restrictions</li>
            <li>Share your account with others</li>
        </ul>
    </section>

    <section>
        <h2>5. User Content</h2>
        <p>
            You retain ownership of the content you create and store in your
            tasks. By using the Service, you grant us a limited license to
            store, process, and display your content solely for the purpose of
            providing the Service to you.
        </p>
        <p>
            You are responsible for the content you create and must ensure it
            does not violate any laws or third-party rights.
        </p>
    </section>

    <section>
        <h2>6. Service Availability</h2>
        <p>
            We strive to maintain high availability of the Service, but we do
            not guarantee uninterrupted access. The Service may be temporarily
            unavailable for maintenance, updates, or due to technical issues.
        </p>
    </section>

    <section>
        <h2>7. Privacy</h2>
        <p>
            Your privacy is important to us. Please review our Privacy Policy,
            which also governs your use of the Service, to understand our
            practices.
        </p>
    </section>

    <section>
        <h2>8. Termination</h2>

        <h3>Termination by You</h3>
        <p>
            You may terminate your account at any time by contacting us or using
            the account deletion feature.
        </p>

        <h3>Termination by Us</h3>
        <p>
            We may terminate or suspend your account if you violate these terms
            or engage in activities that harm the Service or other users.
        </p>

        <h3>Effect of Termination</h3>
        <p>
            Upon termination, your access to the Service will cease, and your
            data may be deleted in accordance with our data retention policies.
        </p>
    </section>

    <section>
        <h2>9. Disclaimers</h2>
        <p>
            THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND,
            EXPRESS OR IMPLIED. WE DISCLAIM ALL WARRANTIES, INCLUDING BUT NOT
            LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
            NON-INFRINGEMENT.
        </p>
        <p>
            We do not warrant that the Service will be error-free, secure, or
            available at all times.
        </p>
    </section>

    <section>
        <h2>10. Limitation of Liability</h2>
        <p>
            TO THE FULLEST EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR
            ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
            DAMAGES ARISING FROM YOUR USE OF THE SERVICE.
        </p>
        <p>
            OUR TOTAL LIABILITY TO YOU SHALL NOT EXCEED THE AMOUNT YOU PAID FOR
            THE SERVICE IN THE PAST 12 MONTHS.
        </p>
    </section>

    <section>
        <h2>11. Indemnification</h2>
        <p>
            You agree to indemnify and hold us harmless from any claims,
            damages, or expenses arising from your use of the Service or
            violation of these terms.
        </p>
    </section>

    <section>
        <h2>12. Changes to Terms</h2>
        <p>
            We reserve the right to modify these terms at any time. We will
            notify users of material changes by email or through the Service.
            Continued use of the Service after changes constitutes acceptance of
            the new terms.
        </p>
    </section>

    <section>
        <h2>13. Governing Law</h2>
        <p>
            These terms shall be governed by and construed in accordance with
            the laws of [Your Jurisdiction], without regard to conflict of law
            principles.
        </p>
    </section>

    <section>
        <h2>14. Contact Information</h2>
        <p>
            If you have any questions about these Terms of Service, please
            contact us at:
        </p>
        <p><strong>Email:</strong> turki.ilyass@gmail.com<br /></p>
    </section>
</template>
