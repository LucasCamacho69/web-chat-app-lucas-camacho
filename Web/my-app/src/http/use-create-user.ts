import { useMutation } from "@tanstack/react-query";
import type { CreateUserRequest } from "./types/create-user-request";

export function useCreateUser() {
	return useMutation({
		mutationFn: async (data: CreateUserRequest) => {
			const response = await fetch("http://localhost:5024/cooked/user", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			if (!response.ok) {
				throw new Error("Failed to create user");
			}

			const result = await response.json();
			return result;
		},
	});
}
