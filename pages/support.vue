<script setup lang="ts">
useHead({ title: 'Support' })

const faqItems = ref([
    {
        id: 1,
        question: "How do I create a new task?",
        answer: "You can create a new task by clicking the '+' button on any date or using the keyboard shortcut. Simply enter your task description and press Enter to save it.",
        isOpen: false
    },
    {
        id: 2,
        question: "Can I organize tasks by priority?",
        answer: "Yes! You can set task priorities from lowest to highest. Tasks are automatically sorted by priority within each day to help you focus on what's most important.",
        isOpen: false
    },
    {
        id: 3,
        question: "How do I mark a task as completed?",
        answer: "Click the checkbox next to any task to mark it as completed. Completed tasks will be visually distinguished and moved to the bottom of your task list.",
        isOpen: false
    },
    {
        id: 4,
        question: "Do my tasks sync across devices?",
        answer: "Yes! Your tasks automatically sync in real-time across all your devices. Changes made on one device will instantly appear on your other devices.",
        isOpen: false
    },
    {
        id: 5,
        question: "Can I access my tasks offline?",
        answer: "DayDo works best with an internet connection for real-time syncing. However, you can view your previously loaded tasks offline, though changes won't sync until you're back online.",
        isOpen: false
    },
    {
        id: 6,
        question: "How do I delete my account?",
        answer: "You can delete your account by going to your user settings and selecting 'Delete Account'. This action is permanent and will remove all your data.",
        isOpen: false
    },
    {
        id: 7,
        question: "Is my data secure?",
        answer: "Yes, we take security seriously. All data is encrypted in transit and at rest. We use industry-standard security practices to protect your information.",
        isOpen: false
    },
    {
        id: 8,
        question: "Can I export my tasks?",
        answer: "Currently, task export is not available, but we're working on adding this feature. You can contact support if you need access to your data.",
        isOpen: false
    }
])

function toggleFAQ(id: number) {
    const item = faqItems.value.find(item => item.id === id)
    if (item) {
        item.isOpen = !item.isOpen
    }
}
</script>

<template>
    <div class="container mx-auto max-w-4xl px-4 py-8">
        <div class="mb-12">
            <h1 class="text-3xl font-bold text-gray-900 mb-4">Support Center</h1>
            <p class="text-lg text-gray-600">
                Get help with DayDo and find answers to frequently asked questions.
            </p>
        </div>

        <!-- Contact Support Section -->
        <section class="mb-12">
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h2 class="text-2xl font-semibold text-gray-900 mb-4">Need Help?</h2>
                <p class="text-gray-700 mb-6">
                    Can't find what you're looking for? Our support team is here to help you get the most out of DayDo.
                </p>
                
                <div class="grid md:grid-cols-2 gap-6">
                    <div class="bg-white rounded-lg border p-4">
                        <div class="flex items-center mb-3">
                            <UiIcon name="mail" class="h-5 w-5 text-blue-600 mr-2" />
                            <h3 class="font-semibold text-gray-900">Email Support</h3>
                        </div>
                        <p class="text-gray-600 text-sm mb-3">
                            Get detailed help via email. We typically respond within 24 hours.
                        </p>
                        <a href="mailto:support@daydo.app" class="text-blue-600 hover:text-blue-800 font-medium">
                            support@daydo.app
                        </a>
                    </div>
                    
                    <div class="bg-white rounded-lg border p-4">
                        <div class="flex items-center mb-3">
                            <UiIcon name="help-circle" class="h-5 w-5 text-blue-600 mr-2" />
                            <h3 class="font-semibold text-gray-900">Response Time</h3>
                        </div>
                        <p class="text-gray-600 text-sm">
                            We aim to respond to all support requests within 24 hours during business days.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section class="mb-12">
            <h2 class="text-2xl font-semibold text-gray-900 mb-6">Frequently Asked Questions</h2>
            
            <div class="space-y-4">
                <div
                    v-for="item in faqItems"
                    :key="item.id"
                    class="border border-gray-200 rounded-lg"
                >
                    <button
                        class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:bg-gray-50"
                        @click="toggleFAQ(item.id)"
                    >
                        <h3 class="font-medium text-gray-900">{{ item.question }}</h3>
                        <UiIcon 
                            :name="item.isOpen ? 'chevron-up' : 'chevron-down'" 
                            class="h-5 w-5 text-gray-500 flex-shrink-0 ml-2"
                        />
                    </button>
                    
                    <div v-if="item.isOpen" class="px-6 pb-4">
                        <p class="text-gray-600">{{ item.answer }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Getting Started Section -->
        <section class="mb-12">
            <h2 class="text-2xl font-semibold text-gray-900 mb-6">Getting Started</h2>
            
            <div class="grid md:grid-cols-2 gap-6">
                <div class="bg-gray-50 rounded-lg p-6">
                    <h3 class="font-semibold text-gray-900 mb-3">Quick Start Guide</h3>
                    <ol class="list-decimal list-inside space-y-2 text-gray-600">
                        <li>Create your account or sign in</li>
                        <li>Navigate to today's date</li>
                        <li>Click the '+' button to add your first task</li>
                        <li>Set priorities and mark tasks as complete</li>
                        <li>Your tasks will sync across all your devices</li>
                    </ol>
                </div>
                
                <div class="bg-gray-50 rounded-lg p-6">
                    <h3 class="font-semibold text-gray-900 mb-3">Keyboard Shortcuts</h3>
                    <div class="space-y-2 text-gray-600">
                        <div class="flex justify-between">
                            <span>Add new task</span>
                            <code class="bg-gray-200 px-2 py-1 rounded text-xs">Ctrl + N</code>
                        </div>
                        <div class="flex justify-between">
                            <span>Mark as complete</span>
                            <code class="bg-gray-200 px-2 py-1 rounded text-xs">Ctrl + Enter</code>
                        </div>
                        <div class="flex justify-between">
                            <span>Navigate dates</span>
                            <code class="bg-gray-200 px-2 py-1 rounded text-xs">← →</code>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Troubleshooting Section -->
        <section class="mb-12">
            <h2 class="text-2xl font-semibold text-gray-900 mb-6">Troubleshooting</h2>
            
            <div class="space-y-6">
                <div class="border-l-4 border-yellow-400 bg-yellow-50 p-4">
                    <h3 class="font-semibold text-gray-900 mb-2">Tasks not syncing?</h3>
                    <p class="text-gray-700 mb-2">Try these steps:</p>
                    <ul class="list-disc list-inside text-gray-600 space-y-1">
                        <li>Check your internet connection</li>
                        <li>Refresh the page (Ctrl+R or Cmd+R)</li>
                        <li>Sign out and sign back in</li>
                        <li>Clear your browser cache</li>
                    </ul>
                </div>
                
                <div class="border-l-4 border-red-400 bg-red-50 p-4">
                    <h3 class="font-semibold text-gray-900 mb-2">Can't sign in?</h3>
                    <p class="text-gray-700 mb-2">Common solutions:</p>
                    <ul class="list-disc list-inside text-gray-600 space-y-1">
                        <li>Check if your email is correct</li>
                        <li>Try the "Forgot Password" option</li>
                        <li>Clear your browser cookies</li>
                        <li>Try using a different browser</li>
                    </ul>
                </div>
                
                <div class="border-l-4 border-green-400 bg-green-50 p-4">
                    <h3 class="font-semibold text-gray-900 mb-2">Performance issues?</h3>
                    <p class="text-gray-700 mb-2">Optimize your experience:</p>
                    <ul class="list-disc list-inside text-gray-600 space-y-1">
                        <li>Close unnecessary browser tabs</li>
                        <li>Update your browser to the latest version</li>
                        <li>Disable browser extensions temporarily</li>
                        <li>Try using an incognito/private window</li>
                    </ul>
                </div>
            </div>
        </section>

        <!-- Contact Information -->
        <section class="bg-gray-50 rounded-lg p-6">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">Still Need Help?</h2>
            <p class="text-gray-700 mb-4">
                If you can't find the answer you're looking for, don't hesitate to reach out to our support team.
            </p>
            
            <div class="space-y-3">
                <div class="flex items-center">
                    <UiIcon name="mail" class="h-5 w-5 text-gray-500 mr-3" />
                    <span class="text-gray-700">
                        <strong>Email:</strong> 
                        <a href="mailto:support@daydo.app" class="text-blue-600 hover:text-blue-800">
                            support@daydo.app
                        </a>
                    </span>
                </div>
                
                <div class="flex items-center">
                    <UiIcon name="clock" class="h-5 w-5 text-gray-500 mr-3" />
                    <span class="text-gray-700">
                        <strong>Response Time:</strong> Within 24 hours
                    </span>
                </div>
            </div>
        </section>
    </div>
</template>