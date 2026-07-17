"use client";
import { usePathname } from 'next/navigation';
import Header from './components/Header';
import Footer from './components/Footer';
import GlobalNotification from './components/GlobalNotification';
import ChatAssistant from './components/ChatAssistant';

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  const isChatPage = pathname === '/chat';

  return (
    <>
      {!isChatPage && <Header />}
      {!isChatPage && <GlobalNotification />}
      <div className="flex flex-col min-h-screen">
        <main className={`${!isChatPage ? 'pt-20' : ''} flex-grow`}>
          {children}
        </main>
        {!isChatPage && <Footer />}
      </div>
      <ChatAssistant />
    </>
  );
}
