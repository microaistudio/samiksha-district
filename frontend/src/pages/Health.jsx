/**
 * Samiksha Dashboard - Health Page
 */
import { Row, Col, Typography, Card, Statistic, Progress, Table, Tag } from 'antd';
import { HeartOutlined, MedicineBoxOutlined, UsergroupAddOutlined, AlertOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const STATS = [
    { title: 'OPD Visits (Today)', value: 1247, icon: <UsergroupAddOutlined />, color: '#1890ff', suffix: '+12%' },
    { title: 'Bed Occupancy', value: 72, icon: <MedicineBoxOutlined />, color: '#52c41a', suffix: '%' },
    { title: 'Critical Patients', value: 8, icon: <HeartOutlined />, color: '#ff4d4f', suffix: '' },
    { title: 'Medicine Stock', value: 94, icon: <MedicineBoxOutlined />, color: '#faad14', suffix: '%' },
];

const DISEASE_DATA = [
    { key: '1', disease: 'Dengue', cases: 12, region: 'Ghumarwin', trend: 'Rising', status: 'Monitor' },
    { key: '2', disease: 'Typhoid', cases: 45, region: 'Jhandutta', trend: 'Stable', status: 'Normal' },
    { key: '3', disease: 'Viral Fever', cases: 156, region: 'Sadar', trend: 'Falling', status: 'Normal' },
];

const columns = [
    { title: 'Disease', dataIndex: 'disease', key: 'disease' },
    { title: 'Active Cases', dataIndex: 'cases', key: 'cases' },
    { title: 'Region', dataIndex: 'region', key: 'region' },
    { title: 'Trend', dataIndex: 'trend', key: 'trend', render: t => <Tag color={t === 'Rising' ? 'red' : 'green'}>{t}</Tag> },
    { title: 'Status', dataIndex: 'status', key: 'status' },
];

export default function Health() {
    return (
        <div style={{ padding: '0 8px' }}>
            <Title level={2}>District Health Overview</Title>

            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                {STATS.map((stat, i) => (
                    <Col xs={24} sm={12} md={6} key={i}>
                        <Card bordered={false} style={{ borderRadius: 8 }}>
                            <Statistic
                                title={stat.title}
                                value={stat.value}
                                suffix={<span style={{ fontSize: 14, color: '#999' }}>{stat.suffix}</span>}
                                prefix={<span style={{ color: stat.color, marginRight: 8 }}>{stat.icon}</span>}
                            />
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row gutter={[16, 16]}>
                <Col xs={24} lg={16}>
                    <Card title="Disease Surveillance" bordered={false} style={{ borderRadius: 12 }}>
                        <Table dataSource={DISEASE_DATA} columns={columns} pagination={false} />
                    </Card>
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Hospital Capacity" bordered={false} style={{ borderRadius: 12 }}>
                        <div style={{ marginBottom: 16 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>RH Bilaspur</Text>
                                <Text>85%</Text>
                            </div>
                            <Progress percent={85} status="active" />
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>CHC Ghumarwin</Text>
                                <Text>62%</Text>
                            </div>
                            <Progress percent={62} status="normal" />
                        </div>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>CHC Jhandutta</Text>
                                <Text>45%</Text>
                            </div>
                            <Progress percent={45} status="success" />
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
