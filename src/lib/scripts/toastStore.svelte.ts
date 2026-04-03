import type { EmailToastCargo } from '$lib/types/actionTypes';

let queue = $state<EmailToastCargo[]>([]);

function add(cargo: EmailToastCargo) {
	console.log(cargo);
	queue = [...queue, cargo];
}

function dismiss() {
	queue = queue.slice(1);
}

export const toastStore = {
	get queue() {
		return queue;
	},
	add,
	dismiss
};
