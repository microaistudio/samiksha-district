/**
 * CMO Portal - State Alerts Page
 * Centralized view of all critical alerts across the state
 */
import { Typography, Row, Col, Card, Alert, Table, Tag, Statistic, Button } from 'antd';
import {
    WarningOutlined,
    CloudOutlined,
    MedicineBoxOutlined,
    CarOutlined,
    ThunderboltOutlined,
    TeamOutlined,
    CheckCircleOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// Mock Alert Data
const CRITICAL_ALERTS = [
    {
        id: 1,
        type: 'weather',
        level: 'critical',
        district: 'Lahaul-Spiti',
        message: 'Heavy Snowfall Warning: Rohtang Pass closed for next 24 hours.',
        timestamp: '10 mins ago'
    },
    {
        id: 2,
        type: 'health',
        level: 'warning',
        district: 'Chamba',
        message: 'Medicine Stock Low: Insulin supply below 10% in District Hospital.',
        timestamp: '1 hour ago'
    },
    {
        id: 3,
        type: 'infra',
        level: 'critical',
        district: 'Kullu',
        message: 'Landslide near Manali: NH-3 blocked at miles 124.',
        timestamp: '2 hours ago'
    }
];

const SLA_BREACHES = [
    { key: '1', department: 'Revenue', district: 'Kangra', breachCount: 45, reason: 'Server Downtime', status: 'Escalated' },
    { key: '2', department: 'IPH', district: 'Mandi', breachCount: 32, reason: 'Staff Shortage', status: 'Pending' },
    { key: '3', department: 'PWD', district: 'Shimla', breachCount: 28, reason: 'Site Inspection Delays', status: 'Resolved' },
    { key: '4', department: 'Health', district: 'Solan', breachCount: 15, reason: 'Verification Pending', status: 'Pending' },
];

const columns = [
    { title: 'District', dataIndex: 'district', key: 'district', render: text => <Text strong>{text}</Text> },
    { title: 'Department', dataIndex: 'department', key: 'department' },
    { title: 'Breaches', dataIndex: 'breachCount', key: 'breachCount', render: count => <Text type="danger" strong>{count}</Text> },
    { title: 'Primary Reason', dataIndex: 'reason', key: 'reason' },
    {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        render: status => (
            <Tag color={status === 'Escalated' ? 'red' : status === 'Resolved' ? 'green' : 'orange'}>
                {status.toUpperCase()}
            </Tag>
        )
    },
    {
        title: 'Action',
        key: 'action',
        render: () => <Button size="small" type="link">View Details</Button>
    }
];

export default function StateAlerts() {
    return (
        <div style={{ padding: '0 8px' }}>
            <div style={{ marginBottom: 24 }}>
                <Title level={2}>🚨 State Command Center Alerts</Title>
                <Paragraph type="secondary">
                    Real-time monitoring of critical incidents requiring immediate intervention
                </Paragraph>
            </div>

            {/* Top Critical Alerts Banner */}
            <div style={{ marginBottom: 24 }}>
                {CRITICAL_ALERTS.map(alert => (
                    <Alert
                        key={alert.id}
                        message={
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>
                                    <Text strong>[{alert.district}]</Text> {alert.message}
                                </span>
                                <Text type="secondary" style={{ fontSize: 12 }}>{alert.timestamp}</Text>
                            </div>
                        }
                        type={alert.level === 'critical' ? 'error' : 'warning'}
                        showIcon
                        icon={
                            alert.type === 'weather' ? <CloudOutlined /> :
                                alert.type === 'health' ? <MedicineBoxOutlined /> :
                                    alert.type === 'infra' ? <CarOutlined /> : <WarningOutlined />
                        }
                        style={{ marginBottom: 12, borderRadius: 8, borderLeft: `4px solid ${alert.level === 'critical' ? '#ff4d4f' : '#faad14'}` }}
                    />
                ))}
            </div>

            <Row gutter={[24, 24]}>
                {/* Statistics Cards */}
                <Col xs={24} md={8}>
                    <Card bordered={false} style={{ height: '100%', borderRadius: 12 }}>
                        <Statistic
                            title="Total Active Alerts"
                            value={24}
                            prefix={<WarningOutlined style={{ color: '#ff4d4f' }} />}
                            suffix={<span style={{ fontSize: 14, color: '#ff4d4f', fontWeight: 'normal' }}>(+5 today)</span>}
                        />
                        <div style={{ marginTop: 16 }}>
                            <Tag color="red">12 Critical</Tag>
                            <Tag color="orange">8 Warning</Tag>
                            <Tag color="blue">4 Info</Tag>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} md={8}>
                    <Card bordered={false} style={{ height: '100%', borderRadius: 12 }}>
                        <Statistic
                            title="Weather Warnings"
                            value={3}
                            prefix={<ThunderboltOutlined style={{ color: '#faad14' }} />}
                        />
                        <Paragraph type="secondary" style={{ marginTop: 8, fontSize: 12 }}>
                            Heavy rain expected in lower Himachal districts.
                        </Paragraph>
                    </Card>
                </Col>
                <Col xs={24} md={8}>
                    <Card bordered={false} style={{ height: '100%', borderRadius: 12 }}>
                        <Statistic
                            title="SLA Breached Applications"
                            value={1081}
                            prefix={<TeamOutlined style={{ color: '#722ed1' }} />}
                        />
                        <Button type="primary" size="small" style={{ marginTop: 8 }}>Escalate All</Button>
                    </Card>
                </Col>

                {/* SLA Breach Table */}
                <Col span={24}>
                    <Card
                        title="📉 SLA Breach Analysis (Requires Action)"
                        bordered={false}
                        style={{ borderRadius: 12 }}
                        extra={<Button>Download Report</Button>}
                    >
                        <Table
                            columns={columns}
                            dataSource={SLA_BREACHES}
                            pagination={false}
                        />
                    </Card>
                </Col>

                {/* IMD Integration Placeholder */}
                <Col span={24}>
                    <Card
                        title="🌨️ Live IMD Satellite Feed"
                        bordered={false}
                        style={{ borderRadius: 12 }}
                    >
                        <div style={{
                            background: '#1a1a2e',
                            height: 300,
                            borderRadius: 8,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'column',
                            color: 'rgba(255,255,255,0.7)'
                        }}>
                            <CloudOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                            <Text style={{ color: 'white' }}>Live Weather Satellite Integration</Text>
                            <Text type="secondary">(Mock Feed - Integration Pending)</Text>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
