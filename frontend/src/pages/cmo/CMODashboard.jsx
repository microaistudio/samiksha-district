/**
 * CMO Samiksha Dashboard - State Level Overview
 * Aggregated view of all 12 HP districts
 */
import { Row, Col, Typography, Card, Statistic, Tag, Progress, Table, Badge } from 'antd';
import {
    GlobalOutlined,
    TeamOutlined,
    FileTextOutlined,
    HeartOutlined,
    WarningOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    CarOutlined
} from '@ant-design/icons';
import { HP_DISTRICTS, STATE_SUMMARY, RANKINGS } from '../../mockData/districts';

const { Title, Text, Paragraph } = Typography;

// District card component
function DistrictCard({ district }) {
    const trendIcon = district.trend === 'up' ? <ArrowUpOutlined style={{ color: '#52c41a' }} /> :
        district.trend === 'down' ? <ArrowDownOutlined style={{ color: '#ff4d4f' }} /> : null;

    const healthColor = district.healthScore >= 85 ? '#52c41a' :
        district.healthScore >= 75 ? '#faad14' : '#ff4d4f';

    return (
        <Card
            bordered={false}
            hoverable
            style={{
                borderRadius: 12,
                height: '100%',
                border: district.isLive ? '2px solid #52c41a' : '1px solid #f0f0f0'
            }}
            bodyStyle={{ padding: 16 }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                    <Text strong style={{ fontSize: 16 }}>{district.name}</Text>
                    {district.isLive ? (
                        <Tag color="green" style={{ marginLeft: 8 }}>🔴 LIVE</Tag>
                    ) : (
                        <Tag color="default" style={{ marginLeft: 8 }}>DEMO</Tag>
                    )}
                </div>
                <Badge
                    count={district.kpis.slaBreached}
                    style={{ backgroundColor: district.kpis.slaBreached > 5 ? '#ff4d4f' : '#faad14' }}
                    size="small"
                />
            </div>

            <div style={{ marginBottom: 12 }}>
                <Text type="secondary" style={{ fontSize: 12 }}>Health Score</Text>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Progress
                        percent={district.healthScore}
                        showInfo={false}
                        strokeColor={healthColor}
                        style={{ flex: 1 }}
                        size="small"
                    />
                    <Text strong style={{ color: healthColor }}>{district.healthScore}%</Text>
                    {trendIcon}
                </div>
            </div>

            <Row gutter={8}>
                <Col span={12}>
                    <div style={{ background: '#f5f5f5', borderRadius: 6, padding: 8, textAlign: 'center' }}>
                        <Text type="secondary" style={{ fontSize: 10, display: 'block' }}>Grievances</Text>
                        <Text strong style={{ color: '#1890ff' }}>{district.kpis.grievancesOpen}</Text>
                    </div>
                </Col>
                <Col span={12}>
                    <div style={{ background: '#f5f5f5', borderRadius: 6, padding: 8, textAlign: 'center' }}>
                        <Text type="secondary" style={{ fontSize: 10, display: 'block' }}>OPD Today</Text>
                        <Text strong style={{ color: '#52c41a' }}>{district.kpis.opdToday.toLocaleString()}</Text>
                    </div>
                </Col>
            </Row>

            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between' }}>
                <Text type="secondary" style={{ fontSize: 11 }}>
                    Pop: {(district.population / 1000).toFixed(0)}K
                </Text>
                <Text type="secondary" style={{ fontSize: 11 }}>
                    {district.blocks} Blocks
                </Text>
            </div>
        </Card>
    );
}

// State KPI tile
function StateKPITile({ title, value, icon, color, suffix }) {
    return (
        <Card bordered={false} style={{ borderRadius: 12, borderLeft: `4px solid ${color}` }}>
            <Statistic
                title={title}
                value={value}
                suffix={suffix}
                prefix={<span style={{ color, marginRight: 8 }}>{icon}</span>}
                valueStyle={{ fontWeight: 700 }}
            />
        </Card>
    );
}

// Rankings table columns
const rankingColumns = [
    {
        title: 'Rank',
        dataIndex: 'rank',
        key: 'rank',
        width: 60,
        render: (_, __, idx) => <Text strong>#{idx + 1}</Text>
    },
    {
        title: 'District',
        dataIndex: 'name',
        key: 'name',
        render: (name, record) => (
            <span>
                {name}
                {record.isLive && <Tag color="green" style={{ marginLeft: 8 }}>LIVE</Tag>}
            </span>
        )
    },
    {
        title: 'Health Score',
        dataIndex: 'healthScore',
        key: 'healthScore',
        render: score => (
            <Progress
                percent={score}
                size="small"
                strokeColor={score >= 85 ? '#52c41a' : score >= 75 ? '#faad14' : '#ff4d4f'}
                style={{ width: 100 }}
            />
        )
    },
    {
        title: 'Trend',
        dataIndex: 'trend',
        key: 'trend',
        render: trend => (
            trend === 'up' ? <Tag color="green"><ArrowUpOutlined /> Improving</Tag> :
                trend === 'down' ? <Tag color="red"><ArrowDownOutlined /> Declining</Tag> :
                    <Tag color="default">Stable</Tag>
        )
    }
];

// AI-generated state summary
const STATE_AI_SUMMARY = `**Himachal Pradesh - Daily Governance Pulse (Jan 4, 2026)**

📊 **State Overview**: 12 districts monitored, 1 live integration (Bilaspur pilot)

🏆 **Top Performers**: Hamirpur (91%), Una (88%), Bilaspur (87%) - Strong grievance resolution

⚠️ **Needs Attention**: Lahaul-Spiti (72%), Chamba (74%) - Weather-related disruptions, high SLA breaches

🚨 **Critical Alerts**:
- ${STATE_SUMMARY.totalSlaBreached} SLA breaches across state requiring immediate escalation
- ${STATE_SUMMARY.roadClosures} road closures - Lahaul-Spiti and Chamba most affected
- Heavy snowfall expected in high-altitude districts

✅ **Today's Highlights**:
- Total OPD: ${STATE_SUMMARY.totalOpdToday.toLocaleString()} patients served
- Grievances resolved: ${STATE_SUMMARY.totalGrievancesResolved} (state-wide)`;

export default function CMODashboard() {
    return (
        <div style={{ padding: '0 8px' }}>
            {/* Header */}
            <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <GlobalOutlined style={{ fontSize: 32, color: '#667eea' }} />
                    <div>
                        <Title level={2} style={{ margin: 0 }}>CMO Samiksha Dashboard</Title>
                        <Text type="secondary">Himachal Pradesh - State Level Governance Overview</Text>
                    </div>
                </div>
            </div>

            {/* State-level KPIs */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={24} sm={12} md={6}>
                    <StateKPITile
                        title="Total Districts"
                        value={STATE_SUMMARY.totalDistricts}
                        icon={<GlobalOutlined />}
                        color="#667eea"
                        suffix={<Text type="secondary" style={{ fontSize: 12 }}>(1 Live)</Text>}
                    />
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <StateKPITile
                        title="Total Population"
                        value={(STATE_SUMMARY.totalPopulation / 1000000).toFixed(1)}
                        icon={<TeamOutlined />}
                        color="#1890ff"
                        suffix="M"
                    />
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <StateKPITile
                        title="Open Grievances"
                        value={STATE_SUMMARY.totalGrievancesOpen}
                        icon={<FileTextOutlined />}
                        color="#faad14"
                    />
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <StateKPITile
                        title="SLA Breached"
                        value={STATE_SUMMARY.totalSlaBreached}
                        icon={<WarningOutlined />}
                        color="#ff4d4f"
                    />
                </Col>
            </Row>

            {/* AI Summary */}
            <Card
                bordered={false}
                style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: 16,
                    marginBottom: 24
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <div style={{ fontSize: 32, background: 'rgba(255,255,255,0.2)', padding: 10, borderRadius: 12 }}>🧠</div>
                    <div>
                        <Text strong style={{ color: 'white', fontSize: 16, display: 'block' }}>State Governance Pulse</Text>
                        <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>AI-Generated Summary for CM Briefing</Text>
                    </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.1)', padding: 16, borderRadius: 12 }}>
                    {STATE_AI_SUMMARY.split('\n').map((line, i) => (
                        <Paragraph key={i} style={{ color: 'white', margin: '4px 0' }}>
                            {line.replace(/\*\*/g, '')}
                        </Paragraph>
                    ))}
                </div>
            </Card>

            {/* District Grid */}
            <Title level={4} style={{ marginBottom: 16 }}>📍 District Overview</Title>
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                {HP_DISTRICTS.map(district => (
                    <Col key={district.id} xs={24} sm={12} md={8} lg={6}>
                        <DistrictCard district={district} />
                    </Col>
                ))}
            </Row>

            {/* Rankings */}
            <Row gutter={[24, 24]}>
                <Col xs={24} lg={12}>
                    <Card
                        title={<span>🏆 Top Performers</span>}
                        bordered={false}
                        style={{ borderRadius: 12 }}
                    >
                        <Table
                            dataSource={RANKINGS.topPerformers.map((d, i) => ({ ...d, key: d.id }))}
                            columns={rankingColumns}
                            pagination={false}
                            size="small"
                        />
                    </Card>
                </Col>
                <Col xs={24} lg={12}>
                    <Card
                        title={<span>⚠️ Needs Attention</span>}
                        bordered={false}
                        style={{ borderRadius: 12 }}
                    >
                        <Table
                            dataSource={RANKINGS.needsAttention.map((d, i) => ({ ...d, key: d.id }))}
                            columns={rankingColumns}
                            pagination={false}
                            size="small"
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
