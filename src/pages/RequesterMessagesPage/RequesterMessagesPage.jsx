import ConversationList from '../../components/ConversationList/ConversationList'
import ChatWindow from '../../components/ChatWindow/ChatWindow'
import useMessaging from '../../hooks/useMessaging'

// ── RequesterMessagesPage ─────────────────────────────────────────────────────
// Two-panel messaging layout for users with the 'requester' role.
// Desktop: side-by-side list + chat | Mobile: toggle between panels.
function RequesterMessagesPage() {
  const {
    filteredConvs,
    messages,
    activeConvId,
    activeConv,
    typingUser,
    search,       setSearch,
    loadingConvs,
    loadingMsgs,
    showMobileChat,
    handleSelectConv,
    handleSend,
    handleBack,
    emitTyping,
    emitStopTyping,
    user,
    isUserOnline,
  } = useMessaging()

  const recipient = activeConv?.otherUser ?? {}
  const isOnline  = isUserOnline(recipient._id)

  return (
    <div className="
      flex h-[calc(100svh-4rem)] -mx-6 -my-6
      bg-[var(--color-surface)]
      rounded-xl overflow-hidden
      border border-[var(--color-border)]
      shadow-[var(--shadow-md)]
    ">

      {/* ── Conversation sidebar ── */}
      <aside className={`
        flex flex-col border-r border-[var(--color-border)]
        w-full md:w-[300px] lg:w-[340px] shrink-0
        ${showMobileChat ? 'hidden md:flex' : 'flex'}
      `}>
        {/* Sidebar header */}
        <div className="px-4 py-4 border-b border-[var(--color-border)] shrink-0">
          <h1 className="text-base font-bold text-[var(--color-text)]">Messages</h1>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            Conversations with your donors
          </p>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-hidden">
          <ConversationList
            conversations={filteredConvs}
            activeId={activeConvId}
            onSelect={handleSelectConv}
            loading={loadingConvs}
            search={search}
            onSearchChange={setSearch}
            isUserOnline={isUserOnline}
          />
        </div>
      </aside>

      {/* ── Chat panel ── */}
      <main className={`
        flex-1 min-w-0
        ${showMobileChat ? 'flex' : 'hidden md:flex'}
        flex-col
      `}>
        {activeConvId ? (
          <ChatWindow
            messages={messages}
            currentUserId={user?._id}
            recipient={recipient}
            isOnline={isOnline}
            loading={loadingMsgs}
            typingUser={typingUser}
            onSend={handleSend}
            onBack={handleBack}
            onTypingStart={emitTyping}
            onTypingStop={emitStopTyping}
          />
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  )
}

// ── Empty state (no conversation selected) ────────────────────────────────────
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-[var(--color-text-subtle)] px-6">
      <div className="
        w-20 h-20 rounded-full
        bg-[var(--color-secondary)]/10
        flex items-center justify-center
        text-4xl select-none
      ">
        📩
      </div>
      <div className="text-center space-y-1">
        <p className="text-base font-semibold text-[var(--color-text)]">
          Select a conversation
        </p>
        <p className="text-sm max-w-[220px] leading-relaxed">
          Your conversations with donors will appear on the left
        </p>
      </div>
    </div>
  )
}

export default RequesterMessagesPage
