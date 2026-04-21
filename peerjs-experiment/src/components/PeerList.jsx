import React from 'react'
import { Box, Typography } from '@mui/material'

function shortId(id) {
  if (!id) return '??'
  return id.slice(0, 8)
}

function PeerItem({ peer }) {
  const displayId = peer.stableId ?? peer.peerId
  const isIdentified = !!peer.stableId

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        px: 1.5,
        py: 1,
        borderRadius: '8px',
        background: 'var(--color-bg-elevated)',
        border: '1px solid var(--color-border)',
      }}
    >
      <Box
        sx={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: isIdentified ? '#3f39fb' : '#573e92',
          boxShadow: isIdentified ? '0 0 6px #3f39fb66' : 'none',
          flexShrink: 0,
          transition: 'all 0.4s ease',
        }}
      />
      <Box sx={{ flex: 1, overflow: 'hidden' }}>
        <Typography
          sx={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '12px',
            color: 'var(--color-text)',
            letterSpacing: '0.04em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
          title={displayId}
        >
          {shortId(displayId)}
          <Typography component="span" sx={{ fontSize: '11px', color: 'var(--color-text-dim)', ml: 0.5 }}>
            …
          </Typography>
        </Typography>
        {!isIdentified && (
          <Typography sx={{ fontSize: '9px', color: 'var(--color-text-dim)', letterSpacing: '0.06em' }}>
            identifying…
          </Typography>
        )}
      </Box>
    </Box>
  )
}

export default function PeerList({ peers, selfId, connected }) {
  const peerValues = Object.values(peers)

  return (
    <Box
      sx={{
        width: 200,
        flexShrink: 0,
        borderLeft: '1px solid var(--color-border)',
        background: 'var(--color-bg-surface)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid var(--color-border)' }}>
        <Typography
          sx={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: 'var(--color-text-muted)',
          }}
        >
          IN ROOM
        </Typography>
      </Box>

      <Box sx={{ flex: 1, overflowY: 'auto', p: 1.5, display: 'flex', flexDirection: 'column', gap: 1 }}>
        {connected && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              px: 1.5,
              py: 1,
              borderRadius: '8px',
              background: 'rgba(63, 57, 251, 0.1)',
              border: '1px solid rgba(63, 57, 251, 0.25)',
            }}
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#3f39fb',
                boxShadow: '0 0 8px #3f39fbaa',
                flexShrink: 0,
              }}
            />
            <Box sx={{ flex: 1, overflow: 'hidden' }}>
              <Typography
                sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '12px',
                  color: '#9d9afc',
                  letterSpacing: '0.04em',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
                title={selfId}
              >
                {selfId ? shortId(selfId) : 'you'}
                <Typography component="span" sx={{ fontSize: '11px', color: 'rgba(157, 154, 252, 0.5)', ml: 0.5 }}>
                  …
                </Typography>
              </Typography>
              <Typography sx={{ fontSize: '9px', color: 'rgba(157, 154, 252, 0.55)', letterSpacing: '0.08em' }}>
                YOU
              </Typography>
            </Box>
          </Box>
        )}

        {peerValues.map((peer) => (
          <PeerItem key={peer.peerId} peer={peer} />
        ))}

        {!connected && (
          <Typography
            sx={{
              fontSize: '11px',
              color: 'var(--color-text-dim)',
              textAlign: 'center',
              mt: 2,
              fontFamily: "'DM Mono', monospace",
              letterSpacing: '0.04em',
            }}
          >
            not connected
          </Typography>
        )}

        {connected && peerValues.length === 0 && (
          <Typography
            sx={{
              fontSize: '11px',
              color: 'var(--color-text-dim)',
              textAlign: 'center',
              mt: 1,
              fontFamily: "'DM Mono', monospace",
              letterSpacing: '0.04em',
            }}
          >
            waiting for peers…
          </Typography>
        )}
      </Box>

      {connected && (
        <Box sx={{ px: 2, py: 1, borderTop: '1px solid var(--color-border)' }}>
          <Typography
            sx={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '10px',
              color: 'var(--color-text-dim)',
              letterSpacing: '0.06em',
            }}
          >
            {peerValues.length + 1} user{peerValues.length + 1 !== 1 ? 's' : ''} total
          </Typography>
        </Box>
      )}
    </Box>
  )
}
