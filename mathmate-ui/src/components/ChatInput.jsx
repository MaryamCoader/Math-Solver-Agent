import { useState, useRef, useEffect } from 'react'
import { Send, Loader2, Sparkles, Mic, Paperclip } from 'lucide-react'

function ChatInput({ onSend, isLoading }) {
  const [input, setInput] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const textareaRef = useRef(null)

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 150)}px`
    }
  }, [input])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSend(input)
      setInput('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="glass border-t border-white/20 dark:border-gray-700/50 p-4 transition-all duration-300">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div
          className={`relative flex items-end gap-3 bg-white/60 dark:bg-gray-800/60 rounded-2xl border-2 transition-all duration-300 ${
            isFocused
              ? 'border-indigo-500/50 shadow-lg shadow-indigo-500/10'
              : 'border-gray-200/50 dark:border-gray-700/50'
          }`}
        >
          {/* Decorative gradient border on focus */}
          {isFocused && (
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-20"></div>
          )}

          {/* Attachment button (decorative) */}
          <button
            type="button"
            className="flex-shrink-0 p-3 text-gray-400 hover:text-indigo-500 transition-colors duration-200"
            title="Attach file (coming soon)"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          {/* Input area */}
          <div className="flex-1 py-2">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Ask any math problem... (e.g., Solve x² + 5x + 6 = 0)"
              className="w-full resize-none bg-transparent border-0 focus:ring-0 focus:outline-none text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 text-base leading-relaxed max-h-[150px]"
              rows={1}
              disabled={isLoading}
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 p-2">
            {/* Voice button (decorative) */}
            <button
              type="button"
              className="p-2.5 text-gray-400 hover:text-indigo-500 transition-colors duration-200 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
              title="Voice input (coming soon)"
            >
              <Mic className="w-5 h-5" />
            </button>

            {/* Send button */}
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`relative flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ripple ${
                input.trim() && !isLoading
                  ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-105'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Helper text */}
        <div className="flex items-center justify-between mt-2 px-2">
          <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Press Enter to send, Shift+Enter for new line
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            {input.length > 0 && `${input.length} characters`}
          </p>
        </div>
      </form>
    </div>
  )
}

export default ChatInput
