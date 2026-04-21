import { useEffect, useRef, useState, useCallback } from 'react'
import { joinRoom } from 'trystero/torrent'

const ROOM_ID = 'p2p-chat-experiment-v1'
const APP_ID = 'trystero-chat-dev'
const STORAGE_ID_KEY = 'trystero-chat-self-id'
const STORAGE_HISTORY_KEY = 'trystero-chat-history'

function getOrCreateSelfId() {
  let id = localStorage.getItem(STORAGE_ID_KEY)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(STORAGE_ID_KEY, id)
  }
  return id
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveHistory(messages) {
  try {
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(messages))
  } catch {
    // Storage full — silently skip
  }
}

export function useRoom() {
  const selfId = useRef(getOrCreateSelfId())
  const [connected, setConnected] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [peers, setPeers] = useState({})
  const [messages, setMessages] = useState(() => loadHistory())

  const roomRef = useRef(null)
  const sendMessageRef = useRef(null)
  const sendHistoryRef = useRef(null)

  // Keep a ref in sync so callbacks always see fresh messages
  const messagesRef = useRef(messages)
  useEffect(() => {
    messagesRef.current = messages
    saveHistory(messages)
  }, [messages])

  const connect = useCallback(() => {
    if (roomRef.current) return
    setConnecting(true)

    const room = joinRoom({ appId: APP_ID }, ROOM_ID)
    roomRef.current = room

    const [sendMsg, getMsg] = room.makeAction('message')
    const [sendHistory, getHistory] = room.makeAction('history')
    const [sendIdentity, getIdentity] = room.makeAction('identity')

    sendMessageRef.current = sendMsg
    sendHistoryRef.current = sendHistory

    room.onPeerJoin((peerId) => {
      // Announce our stable identity to the new peer
      sendIdentity({ selfId: selfId.current }, [peerId])

      setPeers((prev) => ({
        ...prev,
        [peerId]: { peerId, stableId: null, joinedAt: Date.now() },
      }))

      // Share history with the new peer after a short delay
      setTimeout(() => {
        const current = messagesRef.current
        if (current.length > 0 && sendHistoryRef.current) {
          sendHistoryRef.current({ messages: current }, [peerId])
        }
      }, 800)
    })

    room.onPeerLeave((peerId) => {
      setPeers((prev) => {
        const next = { ...prev }
        delete next[peerId]
        return next
      })
    })

    // When a peer tells us their stable identity
    getIdentity((data, peerId) => {
      setPeers((prev) => ({
        ...prev,
        [peerId]: { ...(prev[peerId] ?? {}), peerId, stableId: data.selfId },
      }))
    })

    getMsg((data) => {
      setMessages((prev) => {
        if (prev.some((m) => m.id === data.id)) return prev
        return [
          ...prev,
          {
            id: data.id,
            text: data.text,
            sender: data.senderId,
            timestamp: data.timestamp,
            mine: data.senderId === selfId.current,
          },
        ]
      })
    })

    getHistory((data) => {
      setMessages((prev) => {
        const existingIds = new Set(prev.map((m) => m.id))
        const incoming = (data.messages || []).filter((m) => !existingIds.has(m.id))
        if (incoming.length === 0) return prev
        const tagged = incoming.map((m) => ({
          ...m,
          mine: m.sender === selfId.current,
        }))
        return [...prev, ...tagged].sort((a, b) => a.timestamp - b.timestamp)
      })
    })

    setConnected(true)
    setConnecting(false)

    // Announce our identity to everyone already in the room
    setTimeout(() => sendIdentity({ selfId: selfId.current }), 200)
  }, [])

  const sendMessage = useCallback((text) => {
    if (!sendMessageRef.current || !text.trim()) return

    const timestamp = Date.now()
    const id = `${selfId.current}-${timestamp}`

    const msg = {
      id,
      text: text.trim(),
      sender: selfId.current,
      timestamp,
      mine: true,
    }

    setMessages((prev) => [...prev, msg])
    sendMessageRef.current({ id, text: text.trim(), timestamp, senderId: selfId.current })
  }, [])

  const disconnect = useCallback(() => {
    if (roomRef.current) {
      roomRef.current.leave()
      roomRef.current = null
    }
    setConnected(false)
    setPeers({})
  }, [])

  const clearHistory = useCallback(() => {
    setMessages([])
    localStorage.removeItem(STORAGE_HISTORY_KEY)
  }, [])

  useEffect(() => {
    return () => {
      if (roomRef.current) roomRef.current.leave()
    }
  }, [])

  return {
    connected,
    connecting,
    peers,
    messages,
    connect,
    disconnect,
    sendMessage,
    clearHistory,
    selfId: selfId.current,
  }
}
