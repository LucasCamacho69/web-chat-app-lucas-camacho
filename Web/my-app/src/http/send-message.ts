import { useMutation } from "@tanstack/react-query";
import type { SendMessageRequest } from "./types/send-message-request";

export function useSendMessage() {
	return useMutation({
		mutationFn: async (data: SendMessageRequest) => {
			const response = await fetch("http://localhost:5024/Chat/new", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			if (!response.ok) {
				throw new Error("Failed to send message");
			}

			const result = await response.json();
			return result;
		},
	});
}
