<script setup lang="ts">
import { Temporal } from 'temporal-polyfill'

useHead({ title: 'Privacy Policy' })
const lastUpdated = Temporal.PlainDate.from('2025-07-01').toLocaleString()
</script>

<template>
    <div class="mx-auto flex min-h-screen max-w-3xl flex-col gap-15 p-8">
        <AppHeader />
        <main>
            <article class="prose dark:prose-invert">
                <h1>Privacy Policy</h1>

                <p class="text-sm text-gray-600 dark:text-gray-400">
                    <span
                        class="font-semibold text-gray-700 dark:text-gray-300"
                    >
                        Last updated:
                    </span>
                    {{ lastUpdated }}
                </p>

                <section>
                    <h2>1. Information We Collect</h2>

                    <h3>Account Information</h3>
                    <p>When you create an account, we collect:</p>
                    <ul>
                        <li>
                            Email address (required for account creation and
                            verification)
                        </li>
                        <li>Password (encrypted and stored securely)</li>
                        <li>Account verification status</li>
                    </ul>

                    <h3>Task Data</h3>
                    <p>
                        We store the tasks and related information you create:
                    </p>
                    <ul>
                        <li>Task content and descriptions</li>
                        <li>Task status (pending/completed)</li>
                        <li>Task priority levels</li>
                        <li>Task creation and modification dates</li>
                        <li>Task organization and sorting preferences</li>
                    </ul>
                </section>

                <section>
                    <h2>2. How We Use Your Information</h2>
                    <p>We use your information to:</p>
                    <ul>
                        <li>
                            Provide and maintain our task management service
                        </li>
                        <li>Authenticate your account and maintain security</li>
                        <li>Send account verification emails</li>
                        <li>Sync your tasks across devices in real-time</li>
                        <li>Improve our service and user experience</li>
                        <li>Comply with legal obligations</li>
                    </ul>
                </section>

                <section>
                    <h2>3. Information Sharing</h2>
                    <p>
                        We do not sell, trade, or otherwise transfer your
                        personal information to third parties. We may share
                        information only in the following circumstances:
                    </p>
                    <ul>
                        <li>With your explicit consent</li>
                        <li>
                            To comply with legal requirements or court orders
                        </li>
                        <li>
                            To protect our rights, property, or safety, or that
                            of our users
                        </li>
                        <li>
                            In connection with a business transfer or merger
                        </li>
                    </ul>
                </section>

                <section>
                    <h2>4. Data Security</h2>
                    <p>
                        We implement appropriate security measures to protect
                        your information:
                    </p>
                    <ul>
                        <li>
                            Passwords are encrypted using industry-standard
                            methods
                        </li>
                        <li>
                            Secure HTTPS connections for all data transmission
                        </li>
                        <li>Regular security assessments and updates</li>
                        <li>Access controls and authentication measures</li>
                    </ul>
                </section>

                <section>
                    <h2>5. Data Retention</h2>
                    <p>
                        We retain your information for as long as your account
                        is active or as needed to provide services. You may
                        request deletion of your account and associated data at
                        any time.
                    </p>
                </section>

                <section>
                    <h2>6. Your Rights</h2>
                    <p>You have the right to:</p>
                    <ul>
                        <li>Access your personal information</li>
                        <li>Correct inaccurate information</li>
                        <li>Delete your account and associated data</li>
                        <li>Export your task data</li>
                        <li>Object to processing of your information</li>
                    </ul>
                </section>

                <section>
                    <h2>7. Third-Party Authentication</h2>
                    <p>
                        When you sign in using GitHub or Google, we receive
                        limited information from these services as permitted by
                        your privacy settings with them. We only collect the
                        minimum information necessary for authentication.
                    </p>
                </section>

                <section>
                    <h2>8. Changes to This Policy</h2>
                    <p>
                        We may update this privacy policy from time to time. We
                        will notify you of any changes by posting the new policy
                        on this page and updating the "Last updated" date.
                    </p>
                </section>

                <section>
                    <h2>9. Contact Us</h2>
                    <p>
                        If you have any questions about this privacy policy or
                        our data practices, please contact us at:
                    </p>
                    <p>
                        <strong>Email:</strong> privacy@daydo.app<br />
                        <strong>Address:</strong> [Your business address]
                    </p>
                </section>
            </article>
        </main>
    </div>
</template>
