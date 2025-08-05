import { useQuery } from "@tanstack/react-query";

interface Message {
  username: string;
  content: string;
  timestamp: string;
  sendedAt?: string;
}

export function GetAllMessages() {
  return useQuery<Message[], Error>({
    queryKey: ["messages"],
    queryFn: async () => {
      const response = await fetch("http://localhost:5024/Chat/messages", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to get messages: ${response.statusText}`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Expected an array of messages");
      }
      return data;
    },
    retry: 2, 
    refetchInterval: 5000, 
  });
}