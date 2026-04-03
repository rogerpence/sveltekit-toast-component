<script lang="ts">
	import { onMount } from 'svelte';
	import { toastStore } from '$lib/scripts/toastStore.svelte';

	const AUTO_CLOSE_SECONDS = 4; // Change this value for different auto-close durations
	const PROGRESS_REFRESH_MS = 30; // Milliseconds between progress bar updates

	let popover: HTMLDivElement;
	let progressContainer: HTMLDivElement | null = $state(null);
	let progressBar: HTMLDivElement | null = $state(null);

	let autoCloseTimer: ReturnType<typeof setTimeout> | null = null;
	let progressTimer: ReturnType<typeof setInterval> | null = null;
	let progressStart: number | null = null;

	let displayedToast = $state(toastStore.queue[0] ?? null);

	$effect(() => {
		if (toastStore.queue.length > 0 && popover && !popover.matches(':popover-open')) {
			displayedToast = toastStore.queue[0];
			popover.showPopover();
		}
	});

	const closePopover = () => {
		popover.hidePopover();
	};

	function clearAutoCloseTimer() {
		if (autoCloseTimer) {
			clearTimeout(autoCloseTimer);
			autoCloseTimer = null;
		}
		if (progressTimer) {
			clearInterval(progressTimer);
			progressTimer = null;
		}
		if (progressBar) {
			progressBar.style.width = '100%';
		}
		if (progressContainer) {
			progressContainer.hidden = true;
		}
	}

	function startAutoClose() {
		if (!displayedToast) return;
		clearAutoCloseTimer();
		if (AUTO_CLOSE_SECONDS > 0) {
			if (progressContainer) progressContainer.hidden = false;

			// progressStart = Date.now();

			// if (progressBar) progressBar.style.width = '100%';

			// progressTimer = setInterval(() => {
			// 	const elapsed = (Date.now() - progressStart!) / 1000;
			// 	const percent = Math.max(0, 1 - elapsed / AUTO_CLOSE_SECONDS);
			// 	if (progressBar) progressBar.style.width = percent * 100 + '%';
			// }, PROGRESS_REFRESH_MS);

			autoCloseTimer = setTimeout(() => {
				popover.hidePopover();
			}, AUTO_CLOSE_SECONDS * 1000);
		} else {
			if (progressContainer) progressContainer.hidden = true;
		}
	}

	onMount(() => {
		popover.addEventListener('toggle', (event: ToggleEvent) => {
			if (event.newState === 'open') {
				startAutoClose();
			} else if (event.newState === 'closed') {
				clearAutoCloseTimer();
				toastStore.dismiss();
			}
		});
	});
</script>

<div
	bind:this={popover}
	id="myPopover"
	class="my-popover"
	popover
	role="group"
	aria-labelledby="toast-title"
	aria-describedby="toast-message"
>
	{#if displayedToast}
		<div class="toast-message" role="status" aria-atomic="true">
			<h2 id="toast-title">{displayedToast.title}</h2>
			<p id="toast-message">{displayedToast.message}</p>
		</div>

		<div class="button-wrapper">
			<button
				type="button"
				class="clickable-icon-wrapper"
				onclick={closePopover}
				aria-label="Dismiss notification"
			>
				<svg
					class="close-icon"
					viewBox="0 0 100 100"
					xmlns="http://www.w3.org/2000/svg"
					aria-hidden="true"
					focusable="false"
				>
					<circle class="bg-circle" cx="50" cy="50" r="45" />
					<path class="x-mark" d="M35,35 L65,65 M65,35 L35,65" />
				</svg>
			</button>
		</div>
	{/if}
</div>
