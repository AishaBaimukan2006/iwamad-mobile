import { useEffect, useState } from 'react';
import { subscribeToChat } from '../lib/chat';
import type { ChatMessage } from '../lib/chat';

type ChatStatus = 'connecting' | 'live' | 'error';

export function useChat(eventId: number, eventTitle: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>('connecting');

  useEffect(() => {
    const unsubscribe = subscribeToChat(
      eventId,
      (list) => {
        setMessages(list);
        setStatus('live');
      },
      () => setStatus('error'),
    );
    return unsubscribe;
  }, [eventId, eventTitle]);

  return { messages, status };
}