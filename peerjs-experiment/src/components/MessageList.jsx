import React, { useEffect, useRef } from 'react'
import { Box, Typography } from '@mui/material'
import MessageBubble from './MessageBubble.jsx'

export default function MessageList({ messages, connected }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <Box
      sx={{
        flex: 1,
        overflowY: 'auto',
        pt: 2,
        pb: 1,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {messages.length === 0 && (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 1,
            opacity: 0.35,
            userSelect: 'none',
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '13px',
              letterSpacing: '0.12em',
              color: 'var(--color-text)',
            }}
          >
            {connected ? 'NO MESSAGES YET' : 'JOIN ROOM TO START'}
          </Typography>
          <Typography
            sx={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '11px',
              color: 'var(--color-text-dim)',
            }}
          >
            {connected ? 'send the first message' : 'peer-to-peer — no servers'}
          </Typography>
        </Box>
      )}

      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      <div ref={bottomRef} />
    </Box>
  )
}
