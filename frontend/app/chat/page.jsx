"use client";
import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, User, MessageSquare, Search, Plus, 
  MoreHorizontal, PanelLeftClose, PanelLeftOpen, 
  Mic, AudioLines, ChevronDown, ChevronRight, Sun, Moon, 
  Minimize2, Truck, RefreshCcw, ShieldCheck, Mail,
  Copy, Edit3, Check, X, Share, UserPlus, Pin, Archive, Trash2,
  Sparkles, LogOut, Clock, Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Link from 'next/link';

const ChatPage = () => {
  const { user, logout, openAuthModal } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    document.title = "AI Chat Assistant | Zara Store";
  }, []);
  const [chatMessages, setChatMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [theme, setTheme] = useState('light'); 
  const [searchTerm, setSearchTerm] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [isRecentsOpen, setIsRecentsOpen] = useState(true);
  const [activeMenuIndex, setActiveMenuIndex] = useState(null);
  const [renamingIndex, setRenamingIndex] = useState(null);
  const [renameText, setRenameText] = useState("");
  const chatEndRef = useRef(null);
  const menuRef = useRef(null);
  
  const [recentChats, setRecentChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);

  // Load chats from localStorage
  useEffect(() => {
    const savedChats = localStorage.getItem('zara_chats');
    if (savedChats) {
      const parsed = JSON.parse(savedChats);
      setRecentChats(parsed);
      // Load last chat if exists
      if (parsed.length > 0) {
        setActiveChatId(parsed[0].id);
        setChatMessages(parsed[0].messages);
      }
    }
  }, []);

  // Save chats to localStorage whenever they change
  useEffect(() => {
    if (recentChats.length > 0) {
      localStorage.setItem('zara_chats', JSON.stringify(recentChats));
    }
  }, [recentChats]);

  const filteredChats = recentChats.filter(chat => 
    chat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenuIndex(null);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const createNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: "New Chat",
      messages: [],
      timestamp: new Date().toISOString()
    };
    setRecentChats(prev => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    setChatMessages([]);
    setInputValue("");
  };

  const loadChat = (chat) => {
    setActiveChatId(chat.id);
    setChatMessages(chat.messages);
  };

  const deleteChat = (id) => {
    const updatedChats = recentChats.filter(chat => chat.id !== id);
    setRecentChats(updatedChats);
    localStorage.setItem('zara_chats', JSON.stringify(updatedChats));
    if (activeChatId === id) {
      if (updatedChats.length > 0) {
        loadChat(updatedChats[0]);
      } else {
        setChatMessages([]);
        setActiveChatId(null);
      }
    }
    setActiveMenuIndex(null);
  };

  const archiveChat = (id) => {
    // For now, archive just deletes to keep it simple, or we can add a flag
    deleteChat(id);
  };

  const startRenaming = (index, currentName) => {
    setRenamingIndex(index);
    setRenameText(currentName);
    setActiveMenuIndex(null);
  };

  const saveRename = (index) => {
    const updatedChats = [...recentChats];
    updatedChats[index].title = renameText;
    setRecentChats(updatedChats);
    setRenamingIndex(null);
  };

  const cancelRename = () => {
    setRenamingIndex(null);
  };


  const getSmartResponse = (input) => {
    const text = input.toLowerCase();
    if (text.includes("delivery") || text.includes("ship") || text.includes("order")) return "Zara Luxury Concierge: Standard delivery takes 5-7 business days. You can track your order using your order ID in the tracking section.";
    if (text.includes("refund") || text.includes("return")) return "Zara Luxury Concierge: We offer a 30-day premium return policy. Items must be unworn and in original packaging.";
    if (text.includes("contact") || text.includes("help")) return "Zara Luxury Concierge: Our priority support is available 24/7 at concierge@zara.st.";
    return "Zara Luxury Concierge: That's a great question. Let me assist you with the most premium solution.";
  };

  const handleSendMessage = (e, customText = null) => {
    if (e) e.preventDefault();
    
    if (!user) {
      openAuthModal();
      return;
    }

    const text = customText || inputValue;
    if (!text.trim()) return;

    // If no active chat, create one first
    let currentId = activeChatId;
    if (!currentId) {
      const newId = Date.now().toString();
      const newChat = {
        id: newId,
        title: text.slice(0, 30) + (text.length > 30 ? "..." : ""),
        messages: [],
        timestamp: new Date().toISOString()
      };
      setRecentChats(prev => [newChat, ...prev]);
      setActiveChatId(newId);
      currentId = newId;
    }

    const userMessage = { role: 'user', text };
    const newMessages = [...chatMessages, userMessage];
    setChatMessages(newMessages);
    if (!customText) setInputValue("");

    // Update title if it's the first message
    if (newMessages.length === 1) {
      setRecentChats(prev => prev.map(c => c.id === currentId ? { ...c, title: text.slice(0, 30) + (text.length > 30 ? "..." : "") } : c));
    }

    setTimeout(() => {
      const response = getSmartResponse(text);
      const assistantMessage = { role: 'assistant', text: response };
      const finalMessages = [...newMessages, assistantMessage];
      setChatMessages(finalMessages);
      
      // Save to global state
      setRecentChats(prev => prev.map(chat => 
        chat.id === currentId ? { ...chat, messages: finalMessages } : chat
      ));
    }, 1000);
  };

  const startEditing = (index, text) => {
    setEditingIndex(index);
    setEditText(text);
  };

  const saveEdit = (index) => {
    const updatedMessages = [...chatMessages];
    updatedMessages[index].text = editText;
    setChatMessages(updatedMessages);
    
    // Save to global state
    setRecentChats(prev => prev.map(chat => 
      chat.id === activeChatId ? { ...chat, messages: updatedMessages } : chat
    ));
    
    setEditingIndex(null);
    setEditText("");
  };


  const cancelEdit = () => {
    setEditingIndex(null);
    setEditText("");
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/';
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className={`flex h-screen font-sans overflow-hidden transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-white text-zinc-900'}`}>
      
      {/* SIDEBAR */}
      <div className={`transition-all duration-300 ease-in-out border-r flex flex-col ${isSidebarOpen ? 'w-64' : 'w-[60px]'} ${theme === 'dark' ? 'bg-[#0a0a0a] border-zinc-900' : 'bg-zinc-50 border-zinc-100'}`}>
        
        {/* Collapsed Icon Strip */}
        {!isSidebarOpen && (
          <div className="flex flex-col h-full items-center py-3 gap-1">
            {/* Combined Logo & Panel Toggle */}
            <div className="w-full flex justify-center mb-1">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className={`relative group p-2.5 rounded-xl transition-all ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-200 text-zinc-600'}`}
                title="Open sidebar"
              >
                <div className="group-hover:opacity-0 transition-opacity duration-200">
                  <Sparkles size={22} strokeWidth={1.5} />
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <PanelLeftOpen size={20} strokeWidth={1.5} />
                </div>
              </button>
            </div>
            <button onClick={createNewChat} className={`p-2.5 rounded-xl transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-200 text-zinc-600'}`} title="New chat">
              <Plus size={20} strokeWidth={1.5} />
            </button>
            <button className={`p-2.5 rounded-xl transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-200 text-zinc-600'}`} title="Search">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button className={`p-2.5 rounded-xl transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-200 text-zinc-600'}`} title="Chats">
              <MessageSquare size={20} strokeWidth={1.5} />
            </button>
            <div className="flex-1" />
            <button onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold overflow-hidden border mb-2 ${theme === 'dark' ? 'bg-zinc-100 text-black border-zinc-700' : 'bg-zinc-900 text-white border-zinc-200'}`}>
              <span>{user?.displayName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}</span>
            </button>
          </div>
        )}

        {isSidebarOpen && (
          <div className="flex flex-col h-full opacity-100 transition-opacity duration-300">
            {/* Sidebar Header: Logo with Hover Toggle */}
            <div className="p-4 flex items-center justify-between w-full">
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className={`relative group p-2 rounded-xl transition-all ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200' : 'hover:bg-zinc-200 text-zinc-600 hover:text-zinc-900'}`}
                title="Close sidebar"
              >
                <div className="group-hover:opacity-0 transition-opacity duration-200">
                  <Sparkles size={20} strokeWidth={1.5} />
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <PanelLeftClose size={18} />
                </div>
              </button>
              <button onClick={createNewChat} className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-500' : 'hover:bg-zinc-200 text-zinc-500'}`} title="New Chat">
                <Plus size={18} />
              </button>
            </div>

            {/* Main Actions */}
            <div className="px-2 space-y-1">
              <button onClick={createNewChat} className={`w-full flex items-center gap-3 px-3 py-2 text-[13px] font-medium rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white' : 'hover:bg-zinc-200 text-zinc-700'}`}>
                <Plus size={16} strokeWidth={1.5} />
                New chat
              </button>
              
              <div className="px-3 py-2">
                <div className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border ${theme === 'dark' ? 'bg-zinc-800/50 border-zinc-700' : 'bg-white border-zinc-200'}`}>
                  <Search size={14} className="text-zinc-400" />
                  <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search chats" 
                    className="bg-transparent border-none outline-none text-[12px] w-full placeholder:text-zinc-500"
                  />
                </div>
              </div>
            </div>

            {/* Recents Section */}
            <div className="mt-4 px-4 flex-1 overflow-y-auto no-scrollbar relative">
              <button 
                onClick={() => setIsRecentsOpen(!isRecentsOpen)}
                className="w-full flex items-center justify-between mb-3 group"
              >
                <p className={`text-sm font-normal tracking-wide transition-colors ${theme === 'dark' ? 'text-zinc-400 group-hover:text-zinc-200' : 'text-zinc-500 group-hover:text-zinc-800'}`}>
                  Recents
                </p>
                <ChevronDown 
                  size={14} 
                  className={`transition-transform duration-200 ${isRecentsOpen ? '' : '-rotate-90'} ${theme === 'dark' ? 'text-zinc-600' : 'text-zinc-400'}`} 
                />
              </button>
              
              {isRecentsOpen && (
                <div className="space-y-0.5 animate-in fade-in duration-300">
                  {filteredChats.map((chat) => (
                    <div key={chat.id} className="relative group">
                      {renamingIndex === chat.id ? (
                        <div className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-100'}`}>
                          <input 
                            type="text" 
                            value={renameText}
                            onChange={(e) => setRenameText(e.target.value)}
                            onBlur={() => saveRename(recentChats.findIndex(c => c.id === chat.id))}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') saveRename(recentChats.findIndex(c => c.id === chat.id));
                              if (e.key === 'Escape') cancelRename();
                            }}
                            className={`bg-transparent border-none outline-none text-[13px] w-full font-medium ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}
                            autoFocus
                          />
                        </div>
                      ) : (
                        <>
                          <button 
                            onClick={() => loadChat(chat)}
                            className={`w-full text-left px-3 py-2 text-[13px] rounded-lg truncate transition-colors pr-10 ${
                            activeChatId === chat.id 
                              ? (theme === 'dark' ? 'bg-[#2f2f2f] text-zinc-200 border border-zinc-800' : 'bg-zinc-200 text-zinc-900 border border-zinc-300 shadow-inner')
                              : (theme === 'dark' ? 'text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200' : 'text-zinc-600 hover:bg-zinc-200')
                          }`}>
                            {chat.title}
                          </button>
                          
                          {/* Dots Icon - Appears on Hover */}
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveMenuIndex(activeMenuIndex === chat.id ? null : chat.id);
                            }}
                            className={`absolute right-1 top-1/2 -translate-y-1/2 p-1.5 rounded-md transition-all ${
                              activeMenuIndex === chat.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                            } ${theme === 'dark' ? 'hover:bg-zinc-700 text-zinc-400' : 'hover:bg-zinc-300 text-zinc-500'}`}
                          >
                            <MoreHorizontal size={14} />
                          </button>
                        </>
                      )}

                      {/* Dropdown Menu Card - Positioned to the right */}
                      {activeMenuIndex === chat.id && (
                        <div 
                          ref={menuRef}
                          className={`fixed left-[240px] mt-0 w-[220px] p-1.5 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] z-[100] border animate-in slide-in-from-left-2 fade-in duration-200 ${theme === 'dark' ? 'bg-[#2f2f2f] border-zinc-700' : 'bg-white border-zinc-100'}`}
                          style={{ top: menuRef.current?.getBoundingClientRect().top || 'auto' }}
                        >
                          {[
                            { icon: Share, label: "Share" },
                            { icon: UserPlus, label: "Start a group chat" },
                            { icon: Edit3, label: "Rename", onClick: () => startRenaming(chat.id, chat.title) }
                          ].map((item, idx) => (
                            <button 
                              key={idx} 
                              onClick={item.onClick}
                              className={`w-full flex items-center gap-3 px-3 py-2 text-[13px] font-medium rounded-xl transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-zinc-50 text-zinc-700'}`}
                            >
                              <item.icon size={16} strokeWidth={1.5} />
                              {item.label}
                            </button>
                          ))}
                          <div className={`h-[1px] my-1 ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-100'}`} />
                          {[
                            { icon: Pin, label: "Pin chat" },
                            { icon: Archive, label: "Archive", onClick: () => archiveChat(chat.id) },
                            { icon: Trash2, label: "Delete", onClick: () => deleteChat(chat.id), color: "text-red-500" }
                          ].map((item, idx) => (
                            <button 
                              key={idx} 
                              onClick={item.onClick}
                              className={`w-full flex items-center gap-3 px-3 py-2 text-[13px] font-medium rounded-xl transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800' : 'hover:bg-zinc-50'} ${item.color || (theme === 'dark' ? 'text-zinc-200' : 'text-zinc-700')}`}
                            >
                              <item.icon size={16} strokeWidth={1.5} />
                              {item.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {filteredChats.length === 0 && <p className="px-3 py-2 text-[11px] text-zinc-500 italic">No matches found</p>}
                </div>
              )}
            </div>

            {/* User Profile Section with Popup */}
            <div className={`p-4 border-t relative ${theme === 'dark' ? 'border-zinc-800' : 'border-zinc-200'}`}>
              
              {/* Profile Popover Menu */}
              {isProfileMenuOpen && (
                <div 
                  ref={profileMenuRef}
                  className={`absolute bottom-full left-4 mb-2 w-[240px] p-2 rounded-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.2)] z-[100] border animate-in slide-in-from-bottom-2 fade-in duration-200 ${theme === 'dark' ? 'bg-[#2f2f2f] border-zinc-700' : 'bg-white border-zinc-100'}`}
                >
                  <button className={`w-full flex items-center gap-3 p-2 rounded-xl mb-1 transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800' : 'hover:bg-zinc-50'}`}>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold overflow-hidden border ${theme === 'dark' ? 'bg-zinc-100 text-black border-zinc-700' : 'bg-zinc-900 text-white border-zinc-200'}`}>
                      <span>{user?.displayName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}</span>
                    </div>
                    <div className="text-left flex-1 min-w-0">
                      <p className={`text-[13px] font-bold ${theme === 'dark' ? 'text-zinc-200' : 'text-zinc-900'}`}>{user?.displayName || 'User'}</p>
                    </div>
                    <ChevronRight size={14} className="text-zinc-500" />
                  </button>
                  
                  <div className={`h-[1px] my-1.5 ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-100'}`} />
                  
                  {[
                    { icon: Clock, label: "Personalization" },
                    { icon: User, label: "Profile" },
                    { icon: Settings, label: "Settings" }
                  ].map((item, idx) => (
                    <button key={idx} className={`w-full flex items-center gap-3 px-3 py-2.5 text-[13px] font-medium rounded-xl transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-zinc-50 text-zinc-700'}`}>
                      <item.icon size={16} strokeWidth={1.5} />
                      {item.label}
                    </button>
                  ))}
                  
                  <div className={`h-[1px] my-1.5 ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-100'}`} />
                  
                  <button className={`w-full flex items-center justify-between px-3 py-2.5 text-[13px] font-medium rounded-xl transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-zinc-50 text-zinc-700'}`}>
                    <div className="flex items-center gap-3">
                      <MessageSquare size={16} strokeWidth={1.5} />
                      Help
                    </div>
                    <ChevronRight size={14} className="text-zinc-500" />
                  </button>
                  
                  <button onClick={handleLogout} className={`w-full flex items-center gap-3 px-3 py-2.5 text-[13px] font-medium rounded-xl transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-zinc-50 text-zinc-700'}`}>
                    <LogOut size={16} strokeWidth={1.5} />
                    Log out
                  </button>
                </div>
              )}

              <button 
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className={`w-full flex items-center gap-3 p-2 rounded-xl transition-all ${theme === 'dark' ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold overflow-hidden border ${theme === 'dark' ? 'bg-zinc-100 text-black border-zinc-700' : 'bg-zinc-900 text-white border-zinc-200'}`}>
                  <span>{user?.displayName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}</span>
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className={`text-xs font-bold truncate ${theme === 'dark' ? 'text-zinc-200' : 'text-zinc-900'}`}>{user?.displayName || 'Private Client'}</p>
                  <p className="text-[10px] text-zinc-500 font-medium truncate">{user?.email || 'Member'}</p>
                </div>
                <MoreHorizontal size={16} className={`text-zinc-500 transition-colors ${isProfileMenuOpen ? 'text-zinc-200' : ''}`} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MAIN CONTENT */}
      <div className={`flex-1 flex flex-col relative min-w-0 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
        


        {/* Header Bar */}
        <div className={`h-14 px-4 flex items-center justify-between sticky top-0 z-40 ${theme === 'dark' ? 'bg-black/80 border-b border-zinc-900' : 'bg-white/80 border-b border-zinc-50'} backdrop-blur-sm`}>
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border ${theme === 'dark' ? 'bg-zinc-900 border-zinc-700' : 'bg-zinc-100 border-zinc-200'}`}>
              <Sparkles size={14} className={theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'} strokeWidth={1.5} />
              <span className={`text-[13px] font-black tracking-[0.2em] uppercase ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>AI&nbsp;ZARA</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Link 
              href="/help" 
              className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900'}`}
              title="Shrink to Widget"
            >
              <Minimize2 size={18} />
            </Link>

            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900'}`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </div>

        {/* Chat / Content Area */}
        <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col">
          {chatMessages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center px-4 max-w-4xl mx-auto w-full">
              <h1 className={`text-4xl font-bold mb-12 text-center tracking-tight ${theme === 'dark' ? 'text-zinc-100' : 'text-zinc-800'}`}>How can Zara AI help you?</h1>
              
              <div className="w-full max-w-3xl space-y-6">
                <form onSubmit={handleSendMessage} className="relative group">
                  <div className={`border-2 border-transparent focus-within:border-zinc-500 rounded-[26px] p-2 px-4 shadow-sm transition-all ${theme === 'dark' ? 'bg-[#1a1a1a]' : 'bg-zinc-50'}`}>
                    <div className="flex items-center gap-2 min-h-[52px]">
                       <button type="button" className={`p-2 transition-colors ${theme === 'dark' ? 'text-zinc-500 hover:text-zinc-200' : 'text-zinc-400 hover:text-zinc-900'}`}>
                         <Plus size={20} strokeWidth={1.5} />
                       </button>
                       <input 
                         type="text" 
                         value={inputValue}
                         onChange={(e) => setInputValue(e.target.value)}
                         disabled={!user}
                         placeholder={user ? "Inquire about orders, style, or luxury services..." : "Please login to chat with Zara AI..."} 
                         className={`flex-1 bg-transparent border-none outline-none text-[16px] py-3 ${theme === 'dark' ? 'text-white placeholder:text-zinc-700' : 'text-zinc-900 placeholder:text-zinc-400'} ${!user ? 'cursor-not-allowed opacity-50' : ''}`}
                       />
                       <div className="flex items-center gap-1 pr-1">
                          <button type="button" className={`p-2 transition-colors ${theme === 'dark' ? 'text-zinc-500 hover:text-zinc-200' : 'text-zinc-400 hover:text-zinc-900'}`}>
                             <Mic size={20} strokeWidth={1.5} />
                          </button>
                          <button 
                            type="submit" 
                            className={`p-2 rounded-full transition-all ${user && inputValue.trim() ? (theme === 'dark' ? 'bg-white text-black' : 'bg-zinc-900 text-white shadow-lg') : (theme === 'dark' ? 'bg-zinc-800 text-zinc-700' : 'text-zinc-200')}`}
                          >
                             {user ? <AudioLines size={20} /> : <User size={20} onClick={() => openAuthModal()} />}
                          </button>
                       </div>
                    </div>
                  </div>
                </form>

                <div className="flex flex-wrap justify-center gap-3">
                   {[
                     { icon: Truck, label: "Track my order", text: "I want to track my recent order." },
                     { icon: RefreshCcw, label: "Return policy", text: "What is your luxury return policy?" },
                     { icon: ShieldCheck, label: "Authenticity", text: "Are all products original and certified?" },
                     { icon: Mail, label: "Contact Support", text: "I need to talk to a brand specialist." }
                   ].map((pill, i) => (
                     <button 
                        key={i} 
                        onClick={() => handleSendMessage(null, pill.text)}
                        className={`flex items-center gap-2.5 px-5 py-3 border rounded-full transition-all text-[13px] font-bold ${theme === 'dark' ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200' : 'border-zinc-200 hover:bg-zinc-50 text-zinc-600'}`}
                      >
                        <pill.icon size={16} className="text-zinc-400" strokeWidth={2} />
                        {pill.label}
                     </button>
                   ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto w-full py-10 px-6 space-y-12">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'} group animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                  <div className={`flex gap-6 max-w-[85%] ${msg.role === 'user' ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-[11px] font-bold overflow-hidden border shadow-sm ${msg.role === 'user' ? (theme === 'dark' ? 'bg-white text-black border-zinc-700' : 'bg-zinc-900 text-white border-zinc-200') : (theme === 'dark' ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-zinc-100 text-black border-zinc-200')}`}>
                      {msg.role === 'user' ? (user?.displayName?.[0] || 'U') : 'AI'}
                    </div>
                    <div className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-start' : 'items-end'}`}>
                      <p className={`text-[12px] font-normal tracking-[0.05em] ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        {msg.role === 'user' ? (user?.displayName || 'You') : 'Zara Concierge'}
                      </p>
                      
                      {editingIndex === i ? (
                        <div className={`w-full min-w-[300px] flex flex-col p-4 rounded-[24px] shadow-lg border border-transparent transition-all ${theme === 'dark' ? 'bg-[#2f2f2f]' : 'bg-zinc-50'}`}>
                          <textarea 
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className={`w-full bg-transparent text-[15px] outline-none resize-none no-scrollbar font-medium mb-4 ${theme === 'dark' ? 'text-zinc-100 placeholder:text-zinc-600' : 'text-zinc-900 placeholder:text-zinc-400'}`}
                            rows={3}
                            autoFocus
                          />
                          <div className="flex gap-2 justify-end items-center">
                            <button 
                              onClick={cancelEdit} 
                              className={`px-4 py-1.5 rounded-full text-[13px] font-bold transition-all ${theme === 'dark' ? 'bg-[#171717] text-zinc-300 hover:bg-zinc-800' : 'bg-zinc-200 text-zinc-700 hover:bg-zinc-300'}`}
                            >
                              Cancel
                            </button>
                            <button 
                              onClick={() => saveEdit(i)} 
                              className={`px-5 py-1.5 rounded-full text-[13px] font-bold shadow-sm transition-all ${theme === 'dark' ? 'bg-white text-black hover:bg-zinc-100' : 'bg-zinc-900 text-white hover:bg-black'}`}
                            >
                              Send
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className={`p-5 rounded-[24px] text-[15px] leading-relaxed whitespace-pre-wrap font-medium shadow-sm text-left ${
                          msg.role === 'user' 
                            ? (theme === 'dark' ? 'bg-[#1a1a1a] text-zinc-200 rounded-tl-none' : 'bg-zinc-50 text-zinc-800 rounded-tl-none')
                            : (theme === 'dark' ? 'bg-zinc-800 text-white rounded-tr-none' : 'bg-black text-white rounded-tr-none')
                        }`}>
                          {msg.text}
                        </div>
                      )}
                      
                      {/* User Actions */}
                      {msg.role === 'user' && editingIndex !== i && (
                        <div className="flex gap-1 mt-1 px-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="relative group/tooltip">
                            <button 
                              onClick={() => copyToClipboard(msg.text, i)} 
                              className={`p-1.5 rounded-md transition-colors ${copiedIndex === i ? 'text-emerald-500' : (theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-500' : 'hover:bg-zinc-100 text-zinc-400')}`}
                            >
                              {copiedIndex === i ? <Check size={14} /> : <Copy size={14} />}
                            </button>
                            <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-zinc-900 text-white text-[10px] rounded opacity-0 group-hover/tooltip:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                              {copiedIndex === i ? 'Copied!' : 'Copy'}
                            </span>
                          </div>
                          <div className="relative group/tooltip">
                            <button onClick={() => startEditing(i, msg.text)} className={`p-1.5 rounded-md transition-colors ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-500' : 'hover:bg-zinc-100 text-zinc-400'}`}>
                              <Edit3 size={14} />
                            </button>
                            <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-zinc-900 text-white text-[10px] rounded opacity-0 group-hover/tooltip:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">Edit</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>

        {/* Bottom Input Area */}
        {chatMessages.length > 0 && (
          <div className={`px-4 pb-8 pt-4 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
             <div className="max-w-3xl mx-auto">
                <form onSubmit={handleSendMessage} className="relative group">
                  <div className={`border-2 border-transparent focus-within:border-zinc-500 rounded-[26px] p-1 px-4 shadow-sm transition-all ${theme === 'dark' ? 'bg-[#1a1a1a]' : 'bg-zinc-50'}`}>
                    <div className="flex items-center gap-2 min-h-[48px]">
                       <button type="button" className={`p-2 transition-colors ${theme === 'dark' ? 'text-zinc-500 hover:text-zinc-200' : 'text-zinc-400 hover:text-zinc-900'}`}>
                         <Plus size={20} strokeWidth={1.5} />
                       </button>
                       <input 
                         type="text" 
                         value={inputValue}
                         onChange={(e) => setInputValue(e.target.value)}
                         placeholder="Message Zara AI..." 
                         className={`flex-1 bg-transparent border-none outline-none text-[15px] py-2 ${theme === 'dark' ? 'text-white placeholder:text-zinc-700' : 'text-zinc-900 placeholder:text-zinc-400'}`}
                       />
                       <div className="flex items-center gap-1">
                          <button 
                            type="submit" 
                            className={`p-2 rounded-full transition-all ${user && inputValue.trim() ? (theme === 'dark' ? 'bg-white text-black' : 'bg-zinc-900 text-white') : (theme === 'dark' ? 'bg-zinc-800 text-zinc-700' : 'bg-zinc-200')}`}
                          >
                             {user ? <Send size={18} /> : <User size={18} onClick={() => openAuthModal()} />}
                          </button>
                       </div>
                    </div>
                  </div>
                </form>
                <p className={`text-[9px] text-center mt-3 font-bold uppercase tracking-[0.2em] ${theme === 'dark' ? 'text-zinc-500' : 'text-zinc-400'}`}>Zara AI Luxury Concierge is here to assist with your bespoke shopping needs.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
