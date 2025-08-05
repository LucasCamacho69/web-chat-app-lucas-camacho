import { ChatInterface } from "@/components/chat-interface";
import { useLocation } from "react-router-dom";

export function Chat() {
	const { state } = useLocation();
	const userName = state?.username;

	return <ChatInterface username={userName} />;
}
