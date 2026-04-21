import React from 'react'
import { ThemeProvider, CssBaseline, Box } from '@mui/material'
import theme from './theme.js'
import { useRoom } from './hooks/useRoom.js'
import ConnectionBar from './components/ConnectionBar.jsx'
import MessageList from './components/MessageList.jsx'
import MessageInput from './components/MessageInput.jsx'
import PeerList from './components/PeerList.jsx'

export default function App() {
  const { connected, connecting, peers, messages, connect, disconnect, sendMessage, clearHistory, selfId } = useRoom()

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--color-bg)',
          overflow: 'hidden',
        }}
      >
        {/* Top bar */}
        <ConnectionBar
          connected={connected}
          connecting={connecting}
          onConnect={connect}
          onDisconnect={disconnect}
          onClearHistory={clearHistory}
          peerCount={Object.keys(peers).length}
        />

        {/* Main content area */}
        <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Chat column */}
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <MessageList messages={messages} connected={connected} />
            <MessageInput onSend={sendMessage} disabled={!connected} />
          </Box>

          {/* Peer sidebar */}
          <PeerList peers={peers} selfId={selfId} connected={connected} />
        </Box>
      </Box>
    </ThemeProvider>
  )
}
