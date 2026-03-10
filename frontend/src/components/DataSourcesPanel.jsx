/**
 * Samiksha Dashboard - Data Sources Panel
 * Shows 3 integration methods: API, Web Scraping, Excel Upload
 */
import { Card, Row, Col, Tag, Progress, Typography, Badge, Tooltip } from 'antd';
import {
    ApiOutlined,
    CloudDownloadOutlined,
    FileExcelOutlined,
    CheckCircleOutlined,
    SyncOutlined,
    ClockCircleOutlined
} from '@ant-design/icons';

const { Text, Title } = Typography;

const DATA_SOURCES = [
    {
        key: 'api',
        title: 'API Integration',
        icon: <ApiOutlined />,
        color: '#52c41a',
        bgGradient: 'linear-gradient(135deg, #52c41a20 0%, #52c41a10 100%)',
        status: 'live',
        refreshType: 'NRT',
        refreshLabel: 'Near Real-Time',
        refreshInterval: 'Every 15 mins',
        sources: [
            { name: 'IMD Weather API', records: 24, lastSync: '2 mins ago', status: 'synced' },
            { name: 'CPGRAMS Grievances', records: 156, lastSync: '12 mins ago', status: 'synced' },
            { name: 'eGov Services', records: 89, lastSync: '8 mins ago', status: 'syncing' }
        ],
        totalRecords: 269,
        uptime: 99.2
    },
    {
        key: 'scraping',
        title: 'Web Scraping',
        icon: <CloudDownloadOutlined />,
        color: '#faad14',
        bgGradient: 'linear-gradient(135deg, #faad1420 0%, #faad1410 100%)',
        status: 'active',
        refreshType: 'NRT',
        refreshLabel: 'Near Real-Time',
        refreshInterval: 'Hourly',
        sources: [
            { name: 'NHM Health Portal', records: 1247, lastSync: '45 mins ago', status: 'synced' },
            { name: 'HP Govt Portal', records: 532, lastSync: '38 mins ago', status: 'synced' },
            { name: 'District Website', records: 78, lastSync: '52 mins ago', status: 'synced' }
        ],
        totalRecords: 1857,
        uptime: 97.8
    },
    {
        key: 'excel',
        title: 'Excel Upload',
        icon: <FileExcelOutlined />,
        color: '#1890ff',
        bgGradient: 'linear-gradient(135deg, #1890ff20 0%, #1890ff10 100%)',
        status: 'scheduled',
        refreshType: 'Periodic',
        refreshLabel: 'Scheduled',
        refreshInterval: 'Daily/Weekly',
        sources: [
            { name: 'Health Dept (CMO)', records: 89, lastSync: 'Today 9:00 AM', status: 'uploaded' },
            { name: 'PWD Division', records: 45, lastSync: 'Today 9:30 AM', status: 'uploaded' },
            { name: 'Revenue Dept', records: 234, lastSync: 'Monday 10:00 AM', status: 'pending' }
        ],
        totalRecords: 368,
        uptime: 100
    }
];

function SourceCard({ source }) {
    const statusConfig = {
        live: { color: '#52c41a', text: 'LIVE', icon: <CheckCircleOutlined /> },
        active: { color: '#faad14', text: 'ACTIVE', icon: <SyncOutlined spin /> },
        scheduled: { color: '#1890ff', text: 'SCHEDULED', icon: <ClockCircleOutlined /> }
    };

    const config = statusConfig[source.status];

    return (
        <Card
            bordered={false}
            style={{
                background: source.bgGradient,
                borderRadius: 16,
                border: `1px solid ${source.color}30`,
                height: '100%'
            }}
            bodyStyle={{ padding: 20 }}
        >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: source.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24,
                        color: 'white'
                    }}>
                        {source.icon}
                    </div>
                    <div>
                        <Text strong style={{ fontSize: 16, display: 'block' }}>{source.title}</Text>
                        <Tag color={source.color} style={{ marginTop: 4 }}>
                            {source.refreshType === 'NRT' ? '⚡' : '📅'} {source.refreshLabel}
                        </Tag>
                    </div>
                </div>
                <Badge
                    status={source.status === 'live' ? 'success' : source.status === 'active' ? 'processing' : 'default'}
                    text={<Text style={{ color: config.color, fontWeight: 600 }}>{config.text}</Text>}
                />
            </div>

            {/* Refresh Info */}
            <div style={{
                background: 'white',
                borderRadius: 8,
                padding: '8px 12px',
                marginBottom: 16,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Text type="secondary">Refresh: {source.refreshInterval}</Text>
                <Text strong style={{ color: source.color }}>{source.totalRecords.toLocaleString()} records</Text>
            </div>

            {/* Source List */}
            <div style={{ marginBottom: 16 }}>
                {source.sources.map((s, idx) => (
                    <div key={idx} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '8px 0',
                        borderBottom: idx < source.sources.length - 1 ? '1px solid #f0f0f0' : 'none'
                    }}>
                        <div>
                            <Text style={{ display: 'block' }}>{s.name}</Text>
                            <Text type="secondary" style={{ fontSize: 12 }}>{s.lastSync}</Text>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <Text strong>{s.records}</Text>
                            <Tag
                                color={s.status === 'synced' ? 'green' : s.status === 'syncing' ? 'orange' : s.status === 'uploaded' ? 'blue' : 'default'}
                                style={{ marginLeft: 8, fontSize: 10 }}
                            >
                                {s.status.toUpperCase()}
                            </Tag>
                        </div>
                    </div>
                ))}
            </div>

            {/* Uptime */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text type="secondary">System Uptime</Text>
                    <Text strong>{source.uptime}%</Text>
                </div>
                <Progress
                    percent={source.uptime}
                    showInfo={false}
                    strokeColor={source.color}
                    trailColor="#e8e8e8"
                    size="small"
                />
            </div>
        </Card>
    );
}

export default function DataSourcesPanel({ collapsed = false }) {
    if (collapsed) {
        return (
            <Card
                bordered={false}
                style={{ borderRadius: 12, marginBottom: 24 }}
                bodyStyle={{ padding: 16 }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                    {DATA_SOURCES.map(source => (
                        <Tooltip key={source.key} title={`${source.title}: ${source.totalRecords} records`}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: 10,
                                    background: source.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 18,
                                    color: 'white',
                                    margin: '0 auto 8px'
                                }}>
                                    {source.icon}
                                </div>
                                <Text type="secondary" style={{ fontSize: 12 }}>{source.refreshType}</Text>
                            </div>
                        </Tooltip>
                    ))}
                </div>
            </Card>
        );
    }

    return (
        <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <Title level={4} style={{ margin: 0 }}>📡 Data Integration Sources</Title>
                <Text type="secondary">Last full sync: 2 minutes ago</Text>
            </div>
            <Row gutter={[16, 16]}>
                {DATA_SOURCES.map(source => (
                    <Col key={source.key} xs={24} lg={8}>
                        <SourceCard source={source} />
                    </Col>
                ))}
            </Row>
        </div>
    );
}
