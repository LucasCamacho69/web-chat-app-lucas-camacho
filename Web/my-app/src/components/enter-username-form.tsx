import { Button } from "./ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { useCreateUser } from "@/http/use-create-user";
import { useNavigate } from "react-router-dom"; // Import useNavigate

export function EnterUsernameForm() {
	const [username, setUsername] = useState("");
	const { mutate } = useCreateUser();
	const navigate = useNavigate();

	function handleStartChatting() {
		if (username.trim()) {
			mutate(
				{ username },
				{
					onSuccess: (data) => {
						const userId = data;
						setUsername("");
						navigate("/Chat", { state: { userId, username } });
					},
				},
			);
		}
	}

	return (
		<Card className="w-full max-w-md">
			<CardHeader className="flex flex-col items-center text-center">
				<CardTitle className="text-3xl font-semibold">
					Enter your Username
				</CardTitle>
			</CardHeader>

			<CardContent>
				<div className="flex flex-col gap-4 mt-4">
					<Input
						type="text"
						placeholder="Username"
						className="w-full"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
					/>
					<Button
						type="submit"
						variant="outline"
						className="w-full"
						onClick={handleStartChatting}
					>
						Start chatting
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}
