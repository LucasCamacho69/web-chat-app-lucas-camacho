import { useEffect, useState } from "react";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSendMessage } from "@/http/send-message";
import { GetAllMessages } from "@/http/get-all-messages";
import { useQueryClient } from "@tanstack/react-query";

interface Message {
	id: string;
	userName: string;
	content: string;
	sendedAt: string;
	timestamp?: string;
}
interface ChatInterfaceProps {
	username: string;
}

export function ChatInterface({ username }: ChatInterfaceProps) {
	const queryClient = useQueryClient();
	const { mutate } = useSendMessage();
	const [messages, setMessages] = useState<Message[]>([]);
	const { data, isLoading, error} = GetAllMessages();

	useEffect(() => {
		if (data) {
			const sortedMessages = data.sort((a: Message, b: Message) => {
				const dateA = new Date(a.sendedAt);
				const dateB = new Date(b.sendedAt);
				return dateA.getTime() - dateB.getTime();
			});

			const formattedMessages = sortedMessages.map((msg: Message) => {
				const date = new Date(msg.sendedAt);
				return {
					...msg,
					timestamp: isNaN(date.getTime())
						? "Invalid Date"
						: date.toLocaleTimeString([], {
								hour: "2-digit",
								minute: "2-digit",
						  }),
					userName: msg.userName || "Anonymous",
				};
			});
			setMessages(formattedMessages);
		}
	}, [data]);

	const handleSendMessage = (content: string) => {
		const now = new Date();
		const timestamp = now.toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit",
		});
		const sendedAt = now.toISOString(); // API usa ISO
		mutate(
			{ username, content },
			{
				onSuccess: () => {
					const newMessage: Message = {
						id: `temp-${Date.now()}`, // Temporary ID until refetched
						userName: username,
						content,
						sendedAt,
						timestamp,
					};
					setMessages((prev) => [...prev, newMessage]);
					queryClient.invalidateQueries({ queryKey: ["messages"] });
				},
			},
		);
	};

	return (
		<div className="h-screen flex flex-col bg-background">
			{/* Chat Header */}
			<div className="border-b border-border p-4 bg-card">
				<div className="flex items-center justify-between">
					<div>
						<p className="text-sm text-muted-foreground">
							Logged in as {username}
						</p>
					</div>
					<div className="text-sm text-muted-foreground">
						{messages.length} messages
					</div>
				</div>
			</div>

			{/* Messages Area */}
			<ScrollArea className="flex-1">
				<div className="max-w-4xl mx-auto">
					{isLoading ? (
						<div className="text-center text-muted-foreground p-4">
							Loading messages...
						</div>
					) : error ? (
						<div className="text-center text-destructive p-4">
							Error loading messages: {error.message}
							<button
								onClick={() =>
									queryClient.invalidateQueries({ queryKey: ["messages"] })
								}
								className="ml-2 text-blue-500 underline"
							>
								Retry
							</button>
						</div>
					) : !data || data.length === 0 ? (
						<div className="text-center text-muted-foreground p-4">
							No messages yet.
						</div>
					) : (
						messages.map((message) => (
							<ChatMessage
								key={message.id} 
								content={message.content}
								username={message.userName}
								timestamp={message.timestamp || "Unknown"}
								isCurrentUser={message.userName === username}
							/>
						))
					)}
				</div>
			</ScrollArea>

			{/* Input Area */}
			<div className="max-w-4xl mx-auto w-full">
				<ChatInput onSendMessage={handleSendMessage} />
			</div>
		</div>
	);
}
