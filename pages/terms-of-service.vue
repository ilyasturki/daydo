<script setup lang="ts">
useHead({ title: 'Terms of Service' })
</script>

<template>
    <div class="container mx-auto max-w-4xl px-4 py-8">
        <div class="prose prose-gray mx-auto max-w-none">
            <h1 class="text-3xl font-bold text-gray-900 mb-8">Terms of Service</h1>
            
            <p class="text-sm text-gray-600 mb-8">
                <strong>Last updated:</strong> {{ new Date().toLocaleDateString() }}
            </p>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                <p class="mb-4">
                    By accessing and using DayDo ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">2. Description of Service</h2>
                <p class="mb-4">
                    DayDo is a task management application that allows users to create, organize, and track their daily tasks. The Service includes:
                </p>
                <ul class="list-disc pl-6 mb-4">
                    <li>Task creation and management</li>
                    <li>Real-time synchronization across devices</li>
                    <li>Priority and status tracking</li>
                    <li>Date-based organization</li>
                    <li>User account management</li>
                </ul>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">3. User Accounts</h2>
                
                <h3 class="text-xl font-medium text-gray-800 mb-3">Account Creation</h3>
                <p class="mb-4">
                    To use the Service, you must create an account by providing a valid email address and creating a password. You are responsible for maintaining the confidentiality of your account credentials.
                </p>

                <h3 class="text-xl font-medium text-gray-800 mb-3">Account Responsibilities</h3>
                <p class="mb-4">You agree to:</p>
                <ul class="list-disc pl-6 mb-4">
                    <li>Provide accurate and complete information</li>
                    <li>Keep your account information up to date</li>
                    <li>Maintain the security of your password</li>
                    <li>Notify us immediately of any unauthorized access</li>
                    <li>Accept responsibility for all activities under your account</li>
                </ul>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibent text-gray-900 mb-4">4. Acceptable Use</h2>
                
                <h3 class="text-xl font-medium text-gray-800 mb-3">Permitted Use</h3>
                <p class="mb-4">
                    You may use the Service for personal task management and organization purposes in accordance with these terms.
                </p>

                <h3 class="text-xl font-medium text-gray-800 mb-3">Prohibited Activities</h3>
                <p class="mb-4">You agree not to:</p>
                <ul class="list-disc pl-6 mb-4">
                    <li>Use the Service for any illegal or unauthorized purpose</li>
                    <li>Violate any laws in your jurisdiction</li>
                    <li>Transmit malicious code or harmful content</li>
                    <li>Attempt to gain unauthorized access to the Service</li>
                    <li>Interfere with or disrupt the Service</li>
                    <li>Create multiple accounts to circumvent restrictions</li>
                    <li>Share your account with others</li>
                </ul>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">5. User Content</h2>
                <p class="mb-4">
                    You retain ownership of the content you create and store in your tasks. By using the Service, you grant us a limited license to store, process, and display your content solely for the purpose of providing the Service to you.
                </p>
                <p class="mb-4">
                    You are responsible for the content you create and must ensure it does not violate any laws or third-party rights.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">6. Service Availability</h2>
                <p class="mb-4">
                    We strive to maintain high availability of the Service, but we do not guarantee uninterrupted access. The Service may be temporarily unavailable for maintenance, updates, or due to technical issues.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">7. Privacy</h2>
                <p class="mb-4">
                    Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service, to understand our practices.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">8. Termination</h2>
                
                <h3 class="text-xl font-medium text-gray-800 mb-3">Termination by You</h3>
                <p class="mb-4">
                    You may terminate your account at any time by contacting us or using the account deletion feature.
                </p>

                <h3 class="text-xl font-medium text-gray-800 mb-3">Termination by Us</h3>
                <p class="mb-4">
                    We may terminate or suspend your account if you violate these terms or engage in activities that harm the Service or other users.
                </p>

                <h3 class="text-xl font-medium text-gray-800 mb-3">Effect of Termination</h3>
                <p class="mb-4">
                    Upon termination, your access to the Service will cease, and your data may be deleted in accordance with our data retention policies.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">9. Disclaimers</h2>
                <p class="mb-4">
                    THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. WE DISCLAIM ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                </p>
                <p class="mb-4">
                    We do not warrant that the Service will be error-free, secure, or available at all times.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">10. Limitation of Liability</h2>
                <p class="mb-4">
                    TO THE FULLEST EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE SERVICE.
                </p>
                <p class="mb-4">
                    OUR TOTAL LIABILITY TO YOU SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE SERVICE IN THE PAST 12 MONTHS.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">11. Indemnification</h2>
                <p class="mb-4">
                    You agree to indemnify and hold us harmless from any claims, damages, or expenses arising from your use of the Service or violation of these terms.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">12. Changes to Terms</h2>
                <p class="mb-4">
                    We reserve the right to modify these terms at any time. We will notify users of material changes by email or through the Service. Continued use of the Service after changes constitutes acceptance of the new terms.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">13. Governing Law</h2>
                <p class="mb-4">
                    These terms shall be governed by and construed in accordance with the laws of [Your Jurisdiction], without regard to conflict of law principles.
                </p>
            </section>

            <section class="mb-8">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">14. Contact Information</h2>
                <p class="mb-4">
                    If you have any questions about these Terms of Service, please contact us at:
                </p>
                <p class="mb-4">
                    <strong>Email:</strong> legal@daydo.app<br>
                    <strong>Address:</strong> [Your business address]
                </p>
            </section>
        </div>
    </div>
</template>