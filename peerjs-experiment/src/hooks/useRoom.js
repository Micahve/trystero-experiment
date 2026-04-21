import { useEffect, useRef, useState, useCallback } from 'react'
import { joinRoom } from 'trystero/torrent'

const ROOM_ID = 'p2p-chat-experiment-v1'
const APP_ID = 'trystero-chat-dev'

export function useRoom() {
  const [connected, setConnected] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [peers, setPeers] = useState({})
  const [messages, setMessages] = useState([])
  const roomRef = useRef(null)
  const sendMessageRef = useRef(null)
  const sendHistoryRef = useRef(null)
  const myIdRef = useRef(null)

  const messagesRef = useRef(messages)
  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  const connect = useCallback(() => {
    if (roomRef.current) return
    setConnecting(true)

    const room = joinRoom({ appId: APP_ID }, ROOM_ID)
    roomRef.current = room

    const [sendMsg, getMsg] = room.makeAction('message')
    const [sendHistory, getHistory] = room.makeAction('history')

    sendMessageRef.current = sendMsg
    sendHistoryRef.current = sendHistory

    room.onPeerJoin((peerId) => {
      setPeers((prev) => ({ ...prev, [peerId]: { id: peerId, joinedAt: Date.now() } }))

      // Share history with the new peer after a short delay
      setTimeout(() => {
        const currentMessages = messagesRef.current
        if (currentMessages.length > 0 && sendHistoryRef.current) {
          sendHistoryRef.current({ messages: currentMessages }, [peerId])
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

    getMsg((data, peerId) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `${peerId}-${data.timestamp}`,
          text: data.text,
          sender: peerId,
          timestamp: data.timestamp,
          mine: false,
        },
      ])
    })

    getHistory((data) => {
      setMessages((prev) => {
        // Merge incoming history — deduplicate by id, then sort by timestamp
        const existingIds = new Set(prev.map((m) => m.id))
        const incoming = (data.messages || []).filter((m) => !existingIds.has(m.id))
        if (incoming.length === 0) return prev
        return [...prev, ...incoming].sort((a, b) => a.timestamp - b.timestamp)
      })
    })

    // Store self id once room is joined (Trystero exposes it via selfId)
    myIdRef.current = room.selfId ?? crypto.randomUUID()

    setConnected(true)
    setConnecting(false)
  }, [])

  const sendMessage = useCallback(
    (text) => {
      if (!sendMessageRef.current || !text.trim()) return

      const timestamp = Date.now()
      const myId = myIdRef.current ?? 'me'

      const msg = {
        id: `${myId}-${timestamp}`,
        text: text.trim(),
        sender: myId,
        timestamp,
        mine: true,
      }

      setMessages((prev) => [...prev, msg])
      sendMessageRef.current({ text: text.trim(), timestamp })
    },
    [],
  )

  const disconnect = useCallback(() => {
    if (roomRef.current) {
      roomRef.current.leave()
      roomRef.current = null
    }
    setConnected(false)
    setPeers({})
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (roomRef.current) {
        roomRef.current.leave()
      }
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
    selfId: myIdRef.current,
  }
}
