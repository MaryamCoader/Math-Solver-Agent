import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import { User, Bot, AlertCircle, Copy, Check } from 'lucide-react'
import { useState } from 'react'

function ChatMessage({ message, index }) {
  const isUser = message.role === 'user'
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className={`flex gap-4 ${isUser ? 'flex-row-reverse' : ''} ${
        isUser ? 'slide-in-right' : 'slide-in-left'
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div
          className={`relative w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300 ${
            isUser
              ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
              : message.isError
              ? 'bg-gradient-to-br from-red-500 to-pink-600'
              : 'bg-gradient-to-br from-emerald-500 to-teal-600'
          }`}
        >
          {isUser ? (
            <User className="w-5 h-5 text-white" />
          ) : message.isError ? (
            <AlertCircle className="w-5 h-5 text-white" />
          ) : (
            <Bot className="w-5 h-5 text-white" />
          )}
          {!isUser && !message.isError && (
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
          )}
        </div>
      </div>

      {/* Message bubble */}
      <div className={`max-w-[80%] group ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`relative rounded-2xl px-5 py-4 shadow-lg transition-all duration-300 hover:shadow-xl ${
            isUser
              ? 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white rounded-tr-sm'
              : message.isError
              ? 'glass bg-red-50/80 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-200/50 dark:border-red-800/50 rounded-tl-sm'
              : 'glass bg-white/80 dark:bg-gray-800/80 text-gray-800 dark:text-gray-200 border border-gray-200/50 dark:border-gray-700/50 rounded-tl-sm'
          }`}
        >
          {/* Copy button for assistant messages */}
          {!isUser && message.content && !message.isStreaming && (
            <button
              onClick={copyToClipboard}
              className="absolute top-2 right-2 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
              title="Copy to clipboard"
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-gray-400" />
              )}
            </button>
          )}

          {isUser ? (
            <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
          ) : (
            <div className="message-content pr-8">
              {message.content ? (
                <ReactMarkdown
                  remarkPlugins={[remarkMath]}
                  rehypePlugins={[rehypeKatex]}
                  components={{
                    p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
                    h1: ({ children }) => (
                      <h1 className="text-xl font-bold mt-5 mb-3 first:mt-0">{children}</h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="text-lg font-bold mt-4 mb-2 first:mt-0">{children}</h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-base font-bold mt-3 mb-2 first:mt-0">{children}</h3>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-disc list-outside ml-5 mb-3 space-y-1.5">{children}</ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="list-decimal list-outside ml-5 mb-3 space-y-1.5">{children}</ol>
                    ),
                    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                    strong: ({ children }) => (
                      <strong className="font-semibold">{children}</strong>
                    ),
                    code: ({ inline, children }) =>
                      inline ? (
                        <code className="px-1.5 py-0.5 rounded-md text-sm font-mono">
                          {children}
                        </code>
                      ) : (
                        <code className="block rounded-lg text-sm overflow-x-auto font-mono">
                          {children}
                        </code>
                      ),
                    pre: ({ children }) => (
                      <pre className="rounded-xl overflow-x-auto my-3">
                        {children}
                      </pre>
                    ),
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              ) : (
                <div className="flex items-center gap-2 py-2">
                  <div className="typing-dot w-2.5 h-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
                  <div className="typing-dot w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                  <div className="typing-dot w-2.5 h-2.5 bg-gradient-to-r from-pink-500 to-red-500 rounded-full"></div>
                </div>
              )}
              {message.isStreaming && message.content && (
                <span className="inline-block w-0.5 h-5 bg-gradient-to-b from-indigo-500 to-purple-500 cursor-blink ml-1 rounded-full"></span>
              )}
            </div>
          )}
        </div>

        {/* Timestamp */}
        <p className={`text-xs text-gray-400 mt-1.5 ${isUser ? 'text-right' : 'text-left'}`}>
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  )
}

export default ChatMessage
