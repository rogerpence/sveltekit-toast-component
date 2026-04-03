<script lang="ts">
	import type { PageProps } from './$types';
	import { toastStore } from '$lib/scripts/toastStore.svelte';
	import { type EmailToastCargo } from '$lib/types/actionTypes';

	const userEmail = 'rp@asna.com';

	const downloadEmailCargo: EmailToastCargo = {
		title: 'Download link on its way',
		email: userEmail,
		message: `A download link was emailed to ${userEmail}. It may take a minute or two to arrive. Please don't forget to check your spam folder.`,
		persona: 'DOWNLOAD'
	};

	const contactUsEmailCargo: EmailToastCargo = {
		title: "Thank you! We'll contact you soon",
		email: userEmail,
		message: `Your email from ${userEmail} was sent to ASNA. We'll contact you soon. Thank you!`,
		persona: 'CONTACT_US'
	};

	function showDownloadEmailToast() {
		toastStore.add(downloadEmailCargo);
	}

	function showContactUsEmailToast() {
		toastStore.add(contactUsEmailCargo);
	}

	let { data }: PageProps = $props();
</script>

<a href="/">Goto root</a><br />
<br />
This page shows a few toasts in action.

<br /><br />
<button onclick={showDownloadEmailToast}>Show download email toast</button>
<br /><br />
<button onclick={showContactUsEmailToast}>Show contact us email toast</button>
