import React from 'react'
import { Box, Button, Chip, Typography } from '@mui/material'

export default function ConnectionBar({ connected, connecting, onConnect, onDisconnect, onClearHistory, peerCount }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 3,
        py: 1.5,
        borderBottom: '1px solid var(--color-border)',
        background: 'var(--color-bg-surface)',
        gap: 2,
        flexShrink: 0,
      }}
    >
      {/* Logo / Title */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: connected ? '#3f39fb' : 'var(--color-text-dim)',
            boxShadow: connected ? '0 0 10px #3f39fb88' : 'none',
            transition: 'all 0.4s ease',
          }}
        />
        <Typography
          sx={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: '15px',
            letterSpacing: '0.05em',
            color: 'var(--color-text)',
            userSelect: 'none',
          }}
        >
          P2P — TRYSTERO
        </Typography>
      </Box>

      {/* Status chips */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1, justifyContent: 'center' }}>
        {connected && (
          <>
            <Chip
              label="ROOM: ALPHA-ONE"
              size="small"
              sx={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '11px',
                height: '22px',
                background: 'rgba(63, 57, 251, 0.12)',
                border: '1px solid rgba(63, 57, 251, 0.3)',
                color: '#9d9afc',
                letterSpacing: '0.06em',
              }}
            />
            <Chip
              label={`${peerCount} PEER${peerCount !== 1 ? 'S' : ''}`}
              size="small"
              sx={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '11px',
                height: '22px',
                background: 'rgba(87, 62, 146, 0.15)',
                border: '1px solid rgba(87, 62, 146, 0.35)',
                color: '#b09de0',
                letterSpacing: '0.06em',
              }}
            />
          </>
        )}
        {!connected && !connecting && (
          <Typography sx={{ fontSize: '12px', color: 'var(--color-text-dim)', letterSpacing: '0.04em' }}>
            — disconnected —
          </Typography>
        )}
        {connecting && (
          <Typography
            sx={{
              fontSize: '12px',
              color: '#9d9afc',
              letterSpacing: '0.08em',
              animation: 'pulse 1.2s ease-in-out infinite',
              '@keyframes pulse': {
                '0%, 100%': { opacity: 1 },
                '50%': { opacity: 0.4 },
              },
            }}
          >
            connecting...
          </Typography>
        )}
      </Box>

      {/* Action buttons */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button
          variant="outlined"
          onClick={onClearHistory}
          sx={{
            fontSize: '12px',
            px: 2,
            py: 0.75,
            borderColor: 'rgba(235, 233, 252, 0.1)',
            color: 'var(--color-text-dim)',
            '&:hover': {
              borderColor: 'rgba(220, 60, 60, 0.4)',
              color: 'rgba(240, 100, 100, 0.85)',
              background: 'rgba(220, 60, 60, 0.06)',
            },
          }}
        >
          Clear History
        </Button>

        {!connected ? (
          <Button
            variant="contained"
            onClick={onConnect}
            disabled={connecting}
            sx={{
              background: 'linear-gradient(135deg, #3a31d8 0%, #3f39fb 100%)',
              color: '#ebe9fc',
              fontSize: '12px',
              px: 2.5,
              py: 0.75,
              minWidth: 120,
              '&:hover': {
                background: 'linear-gradient(135deg, #4a41e8 0%, #5f5afc 100%)',
              },
              '&:disabled': {
                background: 'rgba(63, 57, 251, 0.3)',
                color: 'rgba(235, 233, 252, 0.4)',
              },
            }}
          >
            {connecting ? 'Joining...' : 'Join Room'}
          </Button>
        ) : (
          <Button
            variant="outlined"
            onClick={onDisconnect}
            sx={{
              fontSize: '12px',
              px: 2.5,
              py: 0.75,
              minWidth: 120,
              borderColor: 'rgba(235, 233, 252, 0.15)',
              color: 'var(--color-text-muted)',
              '&:hover': {
                borderColor: 'rgba(235, 233, 252, 0.3)',
                color: 'var(--color-text)',
                background: 'rgba(235, 233, 252, 0.04)',
              },
            }}
          >
            Leave Room
          </Button>
        )}
      </Box>
    </Box>
  )
}
