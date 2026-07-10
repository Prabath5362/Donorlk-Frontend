import { useState, useCallback } from 'react'
import ConversationList from '../../components/ConversationList/ConversationList'
import ChatWindow from '../../components/ChatWindow/ChatWindow'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'

// ── DonorMessagesPage ─────────────────────────────────────────────────────────
// This is an architectural scaffold — data fetching and socket logic
// will be implemented in a future iteration.
function DonorMessagesPage() {
  const [activeConversation, setActiveConversation] = useState(null)

  const handleSend = useCallback((text) => {
    // TODO: call sendMessage service + emit socket event
    console.log('Send message:', text)
  }, [])

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-0 overflow-hidden rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-md)] bg-[var(--color-surface)]">
      {/* ── Sidebar: Conversation List ── */}
      <aside className="w-80 shrink-0 flex flex-col border-r border-[var(--color-border)]">
        <div className="px-4 py-3.5 border-b border-[var(--color-border)]">
          <h2 className="text-sm font-semibold text-[var(--color-text)]">Messages</h2>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Your conversations as a donor</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          <ConversationList
            conversations={[]}
            activeId={activeConversation?._id}
            onSelect={setActiveConversation}
            loading={false}
          />
        </div>
      </aside>

      {/* ── Main: Chat Window ── */}
      <main className="flex-1 min-w-0">
        {activeConversation ? (
          <ChatWindow
            messages={[]}
            currentUserId={''}
            recipient={activeConversation.otherUser ?? {}}
            onSend={handleSend}
            onClose={() => setActiveConversation(null)}
          />
        ) : (
          <div className="flex-center flex-col gap-3 h-full text-[var(--color-text-subtle)]">
            <span className="text-5xl">💬</span>
            <p className="text-base font-medium text-[var(--color-text)]">Select a conversation</p>
            <p className="text-sm">Choose a conversation from the list to start messaging.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default DonorMessagesPage
