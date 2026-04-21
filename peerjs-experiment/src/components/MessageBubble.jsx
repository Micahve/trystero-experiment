import React from 'react'
import { Box, Typography } from '@mui/material'

function shortId(id) {
  if (!id) return '??'
  return id.slice(0, 8)
}

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function MessageBubble({ message }) {
  const { text, mine, sender, timestamp } = message

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: mine ? 'flex-end' : 'flex-start',
        mb: 1.5,
        px: 2,
      }}
    >
      {/* Sender label */}
      {!mine && (
        <Typography
          sx={{
            fontSize: '10px',
            color: 'var(--color-text-dim)',
            mb: 0.4,
            ml: 0.5,
            fontFamily: "'DM Mono', monospace",
            letterSpacing: '0.06em',
          }}
        >
          {shortId(sender)}
        </Typography>
      )}

      {/* Bubble */}
      <Box
        sx={{
          maxWidth: '72%',
          px: 2,
          py: 1.2,
          borderRadius: mine ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
          background: mine
            ? 'linear-gradient(135deg, #3a31d8 0%, #3f39fb 100%)'
            : 'var(--color-bg-elevated)',
          border: mine ? 'none' : '1px solid var(--color-border)',
          boxShadow: mine
            ? '0 2px 12px rgba(63, 57, 251, 0.25)'
            : '0 1px 4px rgba(0,0,0,0.3)',
          position: 'relative',
        }}
      >
        <Typography
          sx={{
            fontSize: '13.5px',
            color: mine ? '#ebe9fc' : 'var(--color-text)',
            lineHeight: 1.55,
            wordBreak: 'break-word',
            fontFamily: "'DM Mono', monospace",
          }}
        >
          {text}
        </Typography>
      </Box>

      {/* Timestamp */}
      <Typography
        sx={{
          fontSize: '10px',
          color: 'var(--color-text-dim)',
          mt: 0.4,
          mx: 0.5,
          fontFamily: "'DM Mono', monospace",
          letterSpacing: '0.04em',
        }}
      >
        {formatTime(timestamp)}
      </Typography>
    </Box>
  )
}
