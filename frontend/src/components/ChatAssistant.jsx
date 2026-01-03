/**
 * Samiksha Dashboard - Chat Assistant Component
 */
import { useState, useRef, useEffect } from 'react';
import { Button, Input, Card, Avatar, Typography, FloatButton } from 'antd';
import { RobotOutlined, SendOutlined, CloseOutlined, UserOutlined } from '@ant-design/icons';

const { Text } = Typography;

const MOCK_KNOWLEDGE_BASE = {
    'grievance': "There are 67 open grievances today. The critical focus area is 'Water Supply' in Ghumarwin block (12 complaints).",
    'rain': "IMD has issued a Yellow Alert. 12mm rainfall recording in last 24h. No road closures reported on NH-21.",
    'weather': "Current temperature is 14°C. Light rain expected. Heavy rainfall warning for tomorrow.",
    'health': "OPD visits are stable at 1,247 today. Bed occupancy is 72%. No major disease outbreaks reported.",
    'school': "Total 845 schools reporting. Average attendance is 92%. Mid-day meal distribution is on track.",
    'hello': "Namaste DC Sahib! I am Samiksha AI. I can help you analyze district data, generate reports, or answer queries about Grievances, Health, and Weather.",
    'hi': "Namaste! How can I assist you with the district status today?"
};

export default function ChatAssistant() {
    const [visible, setVisible] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Namaste DC Sahib! I am Samiksha AI. Ask me anything about the district status.' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, visible]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        // User Message
        const userMsg = { id: Date.now(), type: 'user', text: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI Latency
        setTimeout(() => {
            const lowerInput = userMsg.text.toLowerCase();
            let responseText = "I'm still learning district files. Please ask about Grievances, Health, Weather or Schools.";

            // Simple Keyword Matching
            for (const key in MOCK_KNOWLEDGE_BASE) {
                if (lowerInput.includes(key)) {
                    responseText = MOCK_KNOWLEDGE_BASE[key];
                    break;
                }
            }

            const botMsg = { id: Date.now() + 1, type: 'bot', text: responseText };
            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 1200);
    };

    return (
        <>
            {/* Floating Trigger Button */}
            {!visible && (
                <FloatButton
                    icon={<RobotOutlined style={{ color: 'white' }} />}
                    type="primary"
                    style={{ right: 24, bottom: 24, width: 60, height: 60 }}
                    onClick={() => setVisible(true)}
                    tooltip="Ask Samiksha AI"
                />
            )}

            {/* Chat Window */}
            {visible && (
                <div style={{
                    position: 'fixed',
                    right: 24,
                    bottom: 24,
                    width: 350,
                    height: 500,
                    zIndex: 1000,
                    boxShadow: '0 6px 16px 0 rgba(0,0,0,0.1)',
                    borderRadius: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'white',
                    border: '1px solid #f0f0f0'
                }}>
                    {/* Header */}
                    <div style={{
                        padding: '16px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderTopLeftRadius: '12px',
                        borderTopRightRadius: '12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        color: 'white'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Avatar icon={<RobotOutlined />} style={{ backgroundColor: 'white', color: '#667eea' }} />
                            <div>
                                <Text strong style={{ color: 'white', display: 'block' }}>Samiksha AI</Text>
                                <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 10 }}>● Online | RAG Active</Text>
                            </div>
                        </div>
                        <CloseOutlined onClick={() => setVisible(false)} style={{ cursor: 'pointer' }} />
                    </div>

                    {/* Messages Area */}
                    <div style={{ flex: 1, overflowY: 'auto', padding: '16px', background: '#f9f9f9' }}>
                        {messages.map(msg => (
                            <div key={msg.id} style={{
                                display: 'flex',
                                justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
                                marginBottom: '12px'
                            }}>
                                {msg.type === 'bot' && <Avatar size="small" icon={<RobotOutlined />} style={{ backgroundColor: '#667eea', marginRight: 8, marginTop: 4 }} />}
                                <div style={{
                                    maxWidth: '80%',
                                    padding: '10px 14px',
                                    borderRadius: '12px',
                                    background: msg.type === 'user' ? '#1890ff' : 'white',
                                    color: msg.type === 'user' ? 'white' : 'black',
                                    boxShadow: msg.type === 'bot' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                                    borderTopLeftRadius: msg.type === 'bot' ? 0 : 12,
                                    borderTopRightRadius: msg.type === 'user' ? 0 : 12,
                                    fontSize: '13px'
                                }}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
                                <Avatar size="small" icon={<RobotOutlined />} style={{ backgroundColor: '#667eea', marginRight: 8 }} />
                                <div style={{ background: 'white', padding: '8px 12px', borderRadius: 12, borderTopLeftRadius: 0, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                                    <Text type="secondary" style={{ fontSize: 12 }}>Thinking...</Text>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div style={{ padding: '16px', borderTop: '1px solid #f0f0f0' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <Input
                                placeholder="Details regarding..."
                                value={inputValue}
                                onChange={e => setInputValue(e.target.value)}
                                onPressEnter={handleSend}
                                style={{ borderRadius: 20 }}
                            />
                            <Button
                                type="primary"
                                shape="circle"
                                icon={<SendOutlined />}
                                onClick={handleSend}
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
