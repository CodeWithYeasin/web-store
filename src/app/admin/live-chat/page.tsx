'use client';

import { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface ChatSession {
  sessionId: string;
  customerName: string;
  lastMessage?: string;
  unread: number;
}

interface Message {
  _id: string;
  senderId: string;
  message: string;
  createdAt: string;
}

export default function AdminLiveChatPage() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || '', {
      query: { role: 'admin' },
    });

    newSocket.on('connect', () => {
      console.log('Admin connected to chat');
    });

    newSocket.on('new_session', (session: ChatSession) => {
      setSessions(prev => [...prev, session]);
    });

    newSocket.on('message', (message: Message) => {
      if (selectedSession === message.senderId) {
        setMessages(prev => [...prev, message]);
      } else {
        setSessions(prev =>
          prev.map(s =>
            s.sessionId === message.senderId
              ? { ...s, lastMessage: message.message, unread: s.unread + 1 }
              : s
          )
        );
      }
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [selectedSession]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || !socket || !selectedSession) return;

    socket.emit('message', {
      sessionId: selectedSession,
      message: input.trim(),
      isAdmin: true,
    });

    setMessages(prev => [
      ...prev,
      {
        _id: Date.now().toString(),
        senderId: 'admin',
        message: input.trim(),
        createdAt: new Date().toISOString(),
      },
    ]);
    setInput('');
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <div className="w-80 border-r">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Live Chat</h2>
        </div>
        <div className="divide-y">
          {sessions.length === 0 ? (
            <p className="p-4 text-muted-foreground">No active chats</p>
          ) : (
            sessions.map(session => (
              <button
                key={session.sessionId}
                onClick={() => {
                  setSelectedSession(session.sessionId);
                  setSessions(prev =>
                    prev.map(s =>
                      s.sessionId === session.sessionId
                        ? { ...s, unread: 0 }
                        : s
                    )
                  );
                }}
                className={`w-full p-4 text-left hover:bg-muted ${
                  selectedSession === session.sessionId ? 'bg-muted' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {session.customerName.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">
                      {session.customerName}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      {session.lastMessage || 'Start a conversation'}
                    </p>
                  </div>
                  {session.unread > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                      {session.unread}
                    </span>
                  )}
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {selectedSession ? (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(msg => (
                <div
                  key={msg._id}
                  className={`flex ${
                    msg.senderId === 'admin' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.senderId === 'admin'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm">{msg.message}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Type a message..."
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                />
                <Button onClick={handleSend}>Send</Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-muted-foreground">
            Select a chat to start messaging
          </div>
        )}
      </div>
    </div>
  );
}