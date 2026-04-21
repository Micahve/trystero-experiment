import React, { useState, useRef } from 'react'
import { Box, TextField, IconButton } from '@mui/material'

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function MessageInput({ onSend, disabled }) {
  const [value, setValue] = useState('')
  const inputRef = useRef(null)

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <Box
      sx={{
        px: 2,
        py: 1.5,
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        gap: 1,
        alignItems: 'flex-end',
        background: 'var(--color-bg-surface)',
        flexShrink: 0,
      }}
    >
      <TextField
        inputRef={inputRef}
        fullWidth
        multiline
        maxRows={4}
        placeholder={disabled ? 'Join a room to start chatting…' : 'Type a message…'}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        variant="outlined"
        size="small"
        sx={{
          '& .MuiOutlinedInput-root': {
            background: 'var(--color-bg-elevated)',
            borderRadius: '10px',
            fontSize: '13.5px',
            '& textarea': {
              py: 1,
            },
          },
          '& .MuiInputBase-input::placeholder': {
            color: 'var(--color-text-dim)',
            opacity: 1,
            fontSize: '13px',
          },
        }}
      />
      <IconButton
        onClick={handleSend}
        disabled={disabled || !value.trim()}
        sx={{
          width: 38,
          height: 38,
          flexShrink: 0,
          background: disabled || !value.trim()
            ? 'rgba(63, 57, 251, 0.15)'
            : 'linear-gradient(135deg, #3a31d8, #3f39fb)',
          color: disabled || !value.trim() ? 'rgba(235, 233, 252, 0.3)' : '#ebe9fc',
          borderRadius: '10px',
          transition: 'all 0.2s ease',
          '&:hover:not(:disabled)': {
            background: 'linear-gradient(135deg, #4a41e8, #5f5afc)',
            transform: 'scale(1.05)',
          },
          '&.Mui-disabled': {
            background: 'rgba(63, 57, 251, 0.1)',
            color: 'rgba(235, 233, 252, 0.2)',
          },
        }}
      >
        <SendIcon />
      </IconButton>
    </Box>
  )
}
