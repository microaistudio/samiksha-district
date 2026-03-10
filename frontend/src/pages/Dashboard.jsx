/**
 * Samiksha Dashboard - Dashboard Page
 * Enhanced with Data Sources Panel and source badges
 */
import { useState } from 'react';
import { Row, Col, Typography, Card, Tag, Alert, Statistic, Progress, Collapse, Tooltip } from 'antd';
import {
    ReloadOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined,
    WarningOutlined,
    CheckCircleOutlined,
    ExclamationCircleOutlined,
    CloudOutlined,
    HeartOutlined,
    FileTextOutlined,
    CarOutlined,
    ApiOutlined,
    CloudDownloadOutlined,
    FileExcelOutlined
} from '@ant-design/icons';
import DataSourcesPanel from '../components/DataSourcesPanel';

const { Title, Text, Paragraph } = Typography;

// Data source types with visual indicators
const SOURCE_TYPES = {
    api: { icon: <ApiOutlined />, color: '#52c41a', label: 'API', tooltip: 'Near Real-Time API' },
    scraping: { icon: <CloudDownloadOutlined />, color: '#faad14', label: 'Scraped', tooltip: 'Web Scraping (Hourly)' },
    excel: { icon: <FileExcelOutlined />, color: '#1890ff', label: 'Manual', tooltip: 'Excel Upload' }
};

// DATA CONSTANTS with source type
const MOCK_KPIS = [
    { code: 'grievances_open', title: 'Open Grievances', value: 67, unit: '', trend: 'down', trend_value: -8, status: 'normal', icon: <FileTextOutlined />, source: 'api' },
    { code: 'grievances_resolved', title: 'Resolved Today', value: 23, unit: '', trend: 'up', trend_value: 15, status: 'normal', icon: <CheckCircleOutlined />, source: 'api' },
    { code: 'sla_breach', title: 'SLA Breached', value: 5, unit: '', trend: 'down', trend_value: -20, status: 'warning', icon: <ExclamationCircleOutlined />, source: 'api' },
    { code: 'opd_today', title: 'OPD Visits Today', value: 1247, unit: 'patients', trend: 'stable', trend_value: 2, status: 'normal', icon: <HeartOutlined />, source: 'scraping' },
    { code: 'bed_occupancy', title: 'Bed Occupancy', value: 72, unit: '%', trend: 'up', trend_value: 5, status: 'normal', icon: <HeartOutlined />, source: 'excel' },
    { code: 'rainfall', title: 'Rainfall Today', value: 12.5, unit: 'mm', trend: 'stable', trend_value: 0, status: 'normal', icon: <CloudOutlined />, source: 'api' },
    { code: 'temperature', title: 'Temperature', value: 14, unit: '°C', trend: 'stable', trend_value: 0, status: 'normal', icon: <CloudOutlined />, source: 'api' },
    { code: 'road_closures', title: 'Road Closures', value: 1, unit: 'routes', trend: 'down', trend_value: -50, status: 'warning', icon: <CarOutlined />, source: 'excel' },
];

const MOCK_ALERTS = [
    { id: 1, type: 'warning', title: 'High Grievance Inflow', message: 'Naina Devi block: 32% higher complaints than weekly average', department: 'General Admin' },
    { id: 2, type: 'info', title: 'IMD Weather Advisory', message: 'Light rainfall expected in next 24 hours. No major disruption anticipated.', department: 'Disaster Mgmt' },
];

const MOCK_AI_PULSE = `**Today's District Pulse (Jan 3, 2026)**

📊 **Grievances**: Backlog reduced to 67 (down from 82 last week). Focus area: Water supply in Ghumarwin.

🏥 **Health**: OPD stable at 1,247. CHC Naina Devi showing 15% surge - monitoring for outbreak signals.

🌧️ **Weather**: Light rain (12mm) overnight. No road disruptions. NH-21 fully operational.

✅ **Action Items**: 5 SLA breaches pending >7 days require immediate escalation.`;

function KPICard({ kpi }) {
    const statusColors = { normal: '#52c41a', warning: '#faad14', critical: '#ff4d4f' };
    const trendIcon = kpi.trend === 'up' ? <ArrowUpOutlined /> : kpi.trend === 'down' ? <ArrowDownOutlined /> : null;
    const trendColor = kpi.trend_value > 0 ? '#52c41a' : kpi.trend_value < 0 ? '#ff4d4f' : '#8c8c8c';

    return (
        <Card
            bordered={false}
            style={{
                borderLeft: `4px solid ${statusColors[kpi.status]}`,
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                height: '100%'
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '24px', color: statusColors[kpi.status] }}>{kpi.icon}</span>
                <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    {kpi.source && (
                        <Tooltip title={SOURCE_TYPES[kpi.source].tooltip}>
                            <Tag color={SOURCE_TYPES[kpi.source].color} style={{ fontSize: 10, padding: '0 4px' }}>
                                {SOURCE_TYPES[kpi.source].icon}
                            </Tag>
                        </Tooltip>
                    )}
                    <Tag color={statusColors[kpi.status]}>{kpi.status}</Tag>
                </div>
            </div>
            <Statistic
                title={kpi.title}
                value={kpi.value}
                suffix={kpi.unit}
                valueStyle={{ fontSize: '24px', fontWeight: 700 }}
            />
            <div style={{ marginTop: '8px', fontSize: '13px', fontWeight: 500, color: trendColor }}>
                {trendIcon} {Math.abs(kpi.trend_value)}% vs last week
            </div>
        </Card>
    );
}

function AIPulseCard({ content }) {
    return (
        <Card
            bordered={false}
            style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '16px',
                border: 'none',
                minHeight: '200px'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ fontSize: '32px', background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '12px' }}>🧠</div>
                <div>
                    <Text strong style={{ color: 'white', fontSize: 16, display: 'block' }}>District Pulse</Text>
                    <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>AI-Generated Summary</Text>
                </div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '16px', borderRadius: '12px' }}>
                {content.split('\n').map((line, i) => (
                    <Paragraph key={i} style={{ color: 'white', margin: '4px 0' }}>{line.replace(/\*\*/g, '')}</Paragraph>
                ))}
            </div>
        </Card>
    );
}

export default function Dashboard() {
    const [loading, setLoading] = useState(false);

    const handleRefresh = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1000);
    };

    // STRICT INLINE STYLES FOR CONTAINER
    const containerStyle = {
        padding: '24px',
        maxWidth: '1440px',
        margin: '0 auto',
        minHeight: 'calc(100vh - 64px)',
        background: '#f5f7fa',
        display: 'block',     // Ensure block display
        opacity: 1,           // Ensure visibility
        visibility: 'visible' // Ensure visibility
    };

    return (
        <div style={containerStyle}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: '2px solid #e8e8e8' }}>
                <div>
                    <Title level={2} style={{ margin: 0 }}>Bilaspur District Dashboard</Title>
                    <Text type="secondary">Real-time Operations View • POC Build 2 (Safe Mode)</Text>
                </div>
                <div>
                    <ReloadOutlined onClick={handleRefresh} spin={loading} style={{ fontSize: 18, cursor: 'pointer', color: '#667eea' }} />
                </div>
            </div>

            {/* Alerts */}
            <div style={{ marginBottom: '24px' }}>
                {MOCK_ALERTS.map(alert => (
                    <Alert
                        key={alert.id}
                        message={<Text strong>{alert.title}</Text>}
                        description={alert.message}
                        type={alert.type}
                        showIcon
                        style={{ marginBottom: 12, borderRadius: 8 }}
                    />
                ))}
            </div>

            {/* Data Sources Panel */}
            <Collapse
                ghost
                items={[{
                    key: '1',
                    label: <Text strong>📡 Data Integration Sources</Text>,
                    children: <DataSourcesPanel />
                }]}
                style={{ marginBottom: 24, background: 'white', borderRadius: 12 }}
            />

            {/* KPI Grid */}
            <Row gutter={[16, 16]}>
                {MOCK_KPIS.map(kpi => (
                    <Col key={kpi.code} xs={24} sm={12} md={8} lg={6}>
                        <KPICard kpi={kpi} />
                    </Col>
                ))}
            </Row>

            {/* AI Pulse & Stats */}
            <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
                <Col xs={24} lg={16}>
                    <AIPulseCard content={MOCK_AI_PULSE} />
                </Col>
                <Col xs={24} lg={8}>
                    <Card
                        title="Department Health"
                        bordered={false}
                        style={{ height: '100%', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                    >
                        {['Revenue', 'Jal Shakti', 'PWD', 'Health', 'Education'].map((d, i) => (
                            <div key={d} style={{ marginBottom: 16 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Text>{d}</Text>
                                    <Text type="secondary">{80 + i * 2}%</Text>
                                </div>
                                <Progress percent={80 + i * 2} showInfo={false} strokeColor="#52c41a" size="small" />
                            </div>
                        ))}
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
