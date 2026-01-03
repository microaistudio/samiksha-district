/**
 * Samiksha Dashboard - AI Pulse Card Component
 */
import { Card, Typography } from 'antd';
import { RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import './AIPulseCard.css';

const { Text } = Typography;

export default function AIPulseCard({ content, loading = false }) {
    return (
        <Card
            className="ai-pulse-card"
            loading={loading}
        >
            <div className="ai-pulse-header">
                <div className="ai-icon">
                    <ThunderboltOutlined />
                </div>
                <div className="ai-title">
                    <Text strong>District Pulse</Text>
                    <Text type="secondary" className="ai-subtitle">
                        AI-Generated Daily Summary
                    </Text>
                </div>
            </div>

            <div className="ai-pulse-content">
                {content ? (
                    <ReactMarkdown>{content}</ReactMarkdown>
                ) : (
                    <Text type="secondary">No AI summary available</Text>
                )}
            </div>

            <div className="ai-pulse-footer">
                <Text type="secondary" className="ai-disclaimer">
                    <RobotOutlined /> Advisory only • Generated at {new Date().toLocaleTimeString('en-IN')}
                </Text>
            </div>
        </Card>
    );
}
