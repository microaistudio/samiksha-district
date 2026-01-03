/**
 * Samiksha Dashboard - Weather Page
 */
import { Row, Col, Typography, Card, Alert, Tag } from 'antd';
import { CloudOutlined, ThunderboltOutlined, WarningOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const FORECAST = [
    { day: 'Today', temp: '14°C', condition: 'Light Rain', icon: <CloudOutlined />, color: '#1890ff' },
    { day: 'Tomorrow', temp: '12°C', condition: 'Heavy Rain', icon: <ThunderboltOutlined />, color: '#531dab' },
    { day: 'Wed', temp: '15°C', condition: 'Cloudy', icon: <CloudOutlined />, color: '#8c8c8c' },
    { day: 'Thu', temp: '18°C', condition: 'Sunny', icon: <WarningOutlined rotate={180} />, color: '#faad14' },
];

export default function Weather() {
    return (
        <div style={{ padding: '0 8px' }}>
            <Title level={2}>Weather Intelligence</Title>

            <Alert
                message="IMD Yellow Alert"
                description="Heavy rainfall expected in isolated places of Bilaspur district over next 24 hours."
                type="warning"
                showIcon
                icon={<WarningOutlined />}
                style={{ marginBottom: 24, padding: 24, borderRadius: 8, border: '1px solid #ffe58f' }}
            />

            <Row gutter={[16, 16]}>
                {FORECAST.map((day, i) => (
                    <Col xs={24} sm={12} md={6} key={i}>
                        <Card bordered={false} style={{ textAlign: 'center', borderRadius: 12 }}>
                            <Text type="secondary">{day.day}</Text>
                            <div style={{ fontSize: 48, color: day.color, margin: '16px 0' }}>
                                {day.icon}
                            </div>
                            <Title level={3} style={{ margin: 0 }}>{day.temp}</Title>
                            <Text>{day.condition}</Text>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Card title="Road Status" bordered={false} style={{ marginTop: 24, borderRadius: 12 }}>
                <Row gutter={[16, 16]}>
                    <Col span={8}>
                        <Card size="small" title="NH-21 (Chandigarh-Manali)">
                            <Tag color="green">OPEN</Tag>
                        </Card>
                    </Col>
                    <Col span={8}>
                        <Card size="small" title="Shimla-Bilaspur HW">
                            <Tag color="green">OPEN</Tag>
                        </Card>
                    </Col>
                    <Col span={8}>
                        <Card size="small" title="Link Roads > 3000ft">
                            <Tag color="orange">CAUTION (Slippery)</Tag>
                        </Card>
                    </Col>
                </Row>
            </Card>
        </div>
    );
}
