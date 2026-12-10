import React, { useState, useEffect } from 'react'
import { io } from 'socket.io-client'
import './App.css'

const socket = io('http://localhost:5000', {
    autoConnect: false
})

function App() {

    const [userId, setUserId] = useState('')
    const [user, setUser] = useState('')
    const [receiver, setReceiver] = useState('')
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState([])
    const [connected, setConnected] = useState(false)
    const [connectedUsers, setConnectedUsers] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {

        socket.on('connect', () => {
            setConnected(true)
        })

        socket.on('registered', (data) => {
            setUser(data)
            setError('')
        })

        socket.on('connectedUsers', (users) => {
            setConnectedUsers(users)
        })

        socket.on('privateMessage', (messageData) => {

            setMessages(prev => [...prev, messageData])

        })

        socket.on('errorMessage', (data) => {
            setError(data)
        })

        socket.on('disconnect', () => {
            setConnected(false)
            setUser('')
            setConnectedUsers([])
        })

        socket.connect()

        return () => {

            socket.disconnect()

            socket.off('connect')
            socket.off('registered')
            socket.off('connectedUsers')
            socket.off('privateMessage')
            socket.off('errorMessage')
            socket.off('disconnect')
        }

    }, [])

    // Join Chat
    const joinChat = (e) => {

        e.preventDefault()

        if (userId.trim() && connected) {

            setMessages([])
            setError('')

            socket.emit('joinChat', userId.trim())
        }
    }

    // Send Message
    const sendMessage = (e) => {

        e.preventDefault()

        if (receiver.trim() && message.trim() && connected) {

            setError('')

            socket.emit('privateMessage', {
                receiver: receiver.trim(),
                message: message.trim()
            })

            setMessage('')
        }
    }

    // Online users count
    const onlineCount = connectedUsers.filter(
        u => u.online
    ).length

    // Offline users count
    const offlineCount = connectedUsers.filter(
        u => !u.online
    ).length

    // Sent Messages
    const sentMessages = messages.filter(
        msg => msg.sender === user
    )

    // Received Messages
    const receivedMessages = messages.filter(
        msg => msg.receiver === user
    )

    return (

        <div className="chat-container">

            <h1>Private Chat</h1>

            <h3 className={connected ? 'connected' : 'disconnected'}>

                {connected ? '● Connected' : '● Disconnected'}

            </h3>

            {!user ? (

                <form className="login-row" onSubmit={joinChat}>

                    <input
                        type="text"
                        placeholder="Enter User ID"
                        value={userId}
                        onChange={(e) => {
                            setUserId(e.target.value)
                            setError('')
                        }}
                        required
                    />

                    <button type="submit" disabled={!connected}>
                        Join Chat
                    </button>

                </form>

            ) : (

                <div>

                    <h3 className="username">
                        Logged in as {user}
                    </h3>

                    {/* Connected Users */}

                    <div className="online-container">

                        <div className="online-header">

                            <h3>Connected Users</h3>

                            <div className="status-count">

                                <span className="online-count">
                                    {onlineCount} Online
                                </span>

                                <span className="offline-count">
                                    {offlineCount} Offline
                                </span>

                            </div>

                        </div>

                        {connectedUsers.map((u) => (

                            <div className="online-user" key={u.name}>

                                <span>

                                    <span className={
                                        u.online
                                            ? 'green-dot'
                                            : 'red-dot'
                                    }></span>

                                    {u.name}

                                    {u.name === user ? ' (You)' : ''}

                                </span>

                                <span className={
                                    u.online
                                        ? 'online-status'
                                        : 'offline-status'
                                }>

                                    {u.online ? 'Online' : 'Offline'}

                                </span>

                            </div>

                        ))}

                    </div>

                    {/* Send Message Form */}

                    <form onSubmit={sendMessage}>

                        <input
                            type="text"
                            className="receiver-input"
                            placeholder="Enter Receiver ID"
                            value={receiver}
                            onChange={(e) => {
                                setReceiver(e.target.value)
                                setError('')
                            }}
                            required
                        />

                        <div className="message-row">

                            <input
                                type="text"
                                placeholder="Enter Message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                            />

                            <button
                                type="submit"
                                disabled={!connected}
                            >
                                Send
                            </button>

                        </div>

                    </form>

                    {/* Offline Error Message */}

                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    {/* Message Sections */}

                    <div className="messages-container">

                        <div className="sent-section">

                            <h2>Sent Messages</h2>

                            {sentMessages.length === 0 && (
                                <span className="empty-message">
                                    No sent messages
                                </span>
                            )}

                            {sentMessages.map((msg, index) => (

                                <div className="sent-message" key={index}>

                                    <strong>To: {msg.receiver}</strong>

                                    <p>{msg.message}</p>

                                    <small>{msg.time}</small>

                                </div>

                            ))}

                        </div>

                        <div className="received-section">

                            <h2>Received Messages</h2>

                            {receivedMessages.length === 0 && (
                                <span className="empty-message">
                                    No received messages
                                </span>
                            )}

                            {receivedMessages.map((msg, index) => (

                                <div className="received-message" key={index}>

                                    <strong>From: {msg.sender}</strong>

                                    <p>{msg.message}</p>

                                    <small>{msg.time}</small>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            )}

            {!user && error && (
                <p className="error-message">
                    {error}
                </p>
            )}

        </div>
    )
}

export default App