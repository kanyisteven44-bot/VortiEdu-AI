import { useState, useRef, useEffect } from 'react';
import { Send, Search, Plus, Circle, Clock, Paperclip, Smile, Phone, Video, MoreVertical, ChevronLeft } from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, Button, Modal, Input, Select } from '../../components/ui';
import { useAuth } from '../../lib/auth';

interface Message {
  id: string;
  content: string;
  senderId: string;
  senderName: string;
  timestamp: string;
  read: boolean;
}

interface Conversation {
  id: string;
  name: string;
  role: string;
  avatar: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

const SAMPLE_CONVERSATIONS: Conversation[] = [
  {
    id: '1', name: 'Mrs. Sarah Njoki', role: 'Teacher', avatar: 'SN',
    lastMessage: 'John performed well in the last test', lastTime: '10:24 AM', unread: 2, online: true,
    messages: [
      { id: '1', content: 'Good morning! I wanted to update you about John\'s performance.', senderId: 'other', senderName: 'Mrs. Sarah', timestamp: '10:10 AM', read: true },
      { id: '2', content: 'He scored 88% in the last Mathematics test!', senderId: 'other', senderName: 'Mrs. Sarah', timestamp: '10:11 AM', read: true },
      { id: '3', content: 'Thank you for letting me know. That\'s wonderful!', senderId: 'me', senderName: 'Me', timestamp: '10:20 AM', read: true },
      { id: '4', content: 'John performed well in the last test. Keep encouraging him at home.', senderId: 'other', senderName: 'Mrs. Sarah', timestamp: '10:24 AM', read: false },
    ],
  },
  {
    id: '2', name: 'Mr. David Kimani', role: 'Class Teacher', avatar: 'DK',
    lastMessage: 'Reminder: Parent-Teacher meeting Friday', lastTime: 'Yesterday', unread: 1, online: false,
    messages: [
      { id: '1', content: 'Dear parent, this is a reminder about the Parent-Teacher meeting this Friday at 2:00 PM.', senderId: 'other', senderName: 'Mr. Kimani', timestamp: 'Yesterday', read: false },
    ],
  },
  {
    id: '3', name: 'School Admin', role: 'Administration', avatar: 'SA',
    lastMessage: 'Fee invoice for Term 2 is ready', lastTime: 'Mon', unread: 0, online: true,
    messages: [
      { id: '1', content: 'The fee invoice for Term 2, 2026 is now available. Please review and pay before July 15.', senderId: 'other', senderName: 'Admin', timestamp: 'Mon', read: true },
    ],
  },
  {
    id: '4', name: 'Grace Wanjiku', role: 'Student', avatar: 'GW',
    lastMessage: 'I submitted my assignment', lastTime: 'Sun', unread: 0, online: false,
    messages: [
      { id: '1', content: 'Good morning teacher. I submitted my science project assignment.', senderId: 'other', senderName: 'Grace', timestamp: 'Sun', read: true },
      { id: '2', content: 'Great job Grace! I\'ll review it today.', senderId: 'me', senderName: 'Me', timestamp: 'Sun', read: true },
    ],
  },
];

export default function MessagesPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>(SAMPLE_CONVERSATIONS);
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [input, setInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  const [showMobileList, setShowMobileList] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const filtered = conversations.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selected?.messages]);

  const sendMessage = () => {
    if (!input.trim() || !selected) return;
    const msg: Message = {
      id: Date.now().toString(),
      content: input,
      senderId: 'me',
      senderName: `${user?.first_name} ${user?.last_name}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: true,
    };
    setConversations(prev =>
      prev.map(c => c.id === selected.id
        ? { ...c, messages: [...c.messages, msg], lastMessage: input, lastTime: 'Now', unread: 0 }
        : c
      )
    );
    setSelected(prev => prev ? { ...prev, messages: [...prev.messages, msg] } : null);
    setInput('');
  };

  const handleSelect = (conv: Conversation) => {
    setSelected(conv);
    setConversations(prev => prev.map(c => c.id === conv.id ? { ...c, unread: 0 } : c));
    setShowMobileList(false);
  };

  const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0);

  return (
    <Layout title="Messages" subtitle="Communicate with teachers, parents, and staff">
      <div className="h-[calc(100vh-160px)] min-h-[500px]">
        <Card className="flex h-full overflow-hidden">
          {/* Sidebar - Conversation List */}
          <div className={`w-full md:w-80 border-r border-gray-100 flex flex-col flex-shrink-0 ${!showMobileList && selected ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-800">
                  Messages {totalUnread > 0 && <span className="bg-error-500 text-white text-xs px-1.5 py-0.5 rounded-full ml-1">{totalUnread}</span>}
                </h3>
                <Button size="sm" onClick={() => setShowNewModal(true)}>
                  <Plus size={16} /> New
                </Button>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {filtered.map(conv => (
                <button
                  key={conv.id}
                  onClick={() => handleSelect(conv)}
                  className={`w-full flex items-start gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors border-b border-gray-50 text-left ${selected?.id === conv.id ? 'bg-primary-50' : ''}`}
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white font-semibold text-sm">
                      {conv.avatar}
                    </div>
                    {conv.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-success-500 rounded-full border-2 border-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className={`text-sm font-medium truncate ${conv.unread > 0 ? 'text-gray-900' : 'text-gray-700'}`}>{conv.name}</p>
                      <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{conv.lastTime}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{conv.role}</p>
                    <div className="flex items-center justify-between mt-0.5">
                      <p className={`text-xs truncate ${conv.unread > 0 ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>{conv.lastMessage}</p>
                      {conv.unread > 0 && (
                        <span className="w-5 h-5 bg-primary-600 text-white rounded-full text-xs flex items-center justify-center flex-shrink-0 ml-1">{conv.unread}</span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className={`flex-1 flex flex-col ${showMobileList && !selected ? 'hidden md:flex' : 'flex'}`}>
            {selected ? (
              <>
                {/* Chat Header */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-white">
                  <button onClick={() => setShowMobileList(true)} className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
                    <ChevronLeft size={20} />
                  </button>
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white font-semibold">
                      {selected.avatar}
                    </div>
                    {selected.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success-500 rounded-full border-2 border-white" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{selected.name}</p>
                    <p className="text-xs text-gray-500">{selected.online ? 'Online' : 'Offline'} · {selected.role}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-xl text-gray-500 transition-colors"><Phone size={18} /></button>
                    <button className="p-2 hover:bg-gray-100 rounded-xl text-gray-500 transition-colors"><Video size={18} /></button>
                    <button className="p-2 hover:bg-gray-100 rounded-xl text-gray-500 transition-colors"><MoreVertical size={18} /></button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">
                  {selected.messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                        msg.senderId === 'me'
                          ? 'bg-primary-600 text-white rounded-br-sm'
                          : 'bg-white text-gray-800 shadow-sm rounded-bl-sm border border-gray-100'
                      }`}>
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                        <p className={`text-xs mt-1 ${msg.senderId === 'me' ? 'text-primary-200' : 'text-gray-400'} flex items-center gap-1`}>
                          <Clock size={9} /> {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-100 bg-white">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors">
                      <Paperclip size={20} />
                    </button>
                    <input
                      type="text"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyPress={e => e.key === 'Enter' && sendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors">
                      <Smile size={20} />
                    </button>
                    <button
                      onClick={sendMessage}
                      disabled={!input.trim()}
                      className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Send size={28} className="text-primary-500" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-lg">Select a conversation</h3>
                  <p className="text-gray-500 text-sm mt-1">Choose from your messages or start a new one</p>
                  <Button className="mt-4" onClick={() => setShowNewModal(true)}>
                    <Plus size={18} /> New Message
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* New Message Modal */}
      <Modal isOpen={showNewModal} onClose={() => setShowNewModal(false)} title="New Message">
        <div className="space-y-4">
          <Input label="To (Name or Role)" placeholder="Search for a person..." />
          <Select
            label="Message Type"
            options={[
              { value: 'direct', label: 'Direct Message' },
              { value: 'announcement', label: 'Announcement' },
              { value: 'group', label: 'Group Message' },
            ]}
          />
          <Input label="Subject (optional)" placeholder="Message subject" />
          <div>
            <label className="label">Message</label>
            <textarea
              className="input resize-none"
              rows={4}
              placeholder="Type your message..."
            />
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <Button variant="ghost" onClick={() => setShowNewModal(false)} fullWidth>Cancel</Button>
          <Button fullWidth>
            <Send size={16} /> Send Message
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
