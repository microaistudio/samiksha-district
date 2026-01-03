/**
 * Samiksha Dashboard - Education Page
 */
import { Typography, Row, Col, Card, Statistic, Tag } from 'antd';
import ReactECharts from 'echarts-for-react';
import { ReadOutlined, TeamOutlined, TrophyOutlined, RiseOutlined } from '@ant-design/icons';

const { Title } = Typography;

// Mock Data for Charts
const attendanceOption = {
    title: { text: 'Avg Attendance by Block (%)', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['Sadar', 'Ghumarwin', 'Jhandutta', 'Naina Devi'] },
    yAxis: { type: 'value', max: 100 },
    series: [{
        data: [92, 88, 94, 85],
        type: 'bar',
        itemStyle: { color: '#667eea' },
        label: { show: true, position: 'top' }
    }]
};

const genderOption = {
    title: { text: 'Student Gender Ratio', left: 'center' },
    tooltip: { trigger: 'item' },
    legend: { bottom: '0%' },
    series: [
        {
            name: 'Gender',
            type: 'pie',
            radius: ['40%', '70%'],
            data: [
                { value: 21500, name: 'Boys' },
                { value: 20500, name: 'Girls' }
            ],
            itemStyle: {
                borderRadius: 10,
                borderColor: '#fff',
                borderWidth: 2
            }
        }
    ]
};

const trendOption = {
    title: { text: 'Board Results (Class 10) - 5 Year Trend', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['2021', '2022', '2023', '2024', '2025'] },
    yAxis: { type: 'value', min: 70, max: 100 },
    series: [{
        data: [78, 82, 85, 88, 91],
        type: 'line',
        smooth: true,
        areaStyle: { opacity: 0.2 },
        itemStyle: { color: '#52c41a' }
    }]
};

const STATS = [
    { title: 'Total Schools', value: 845, icon: <ReadOutlined />, color: '#1890ff' },
    { title: 'Total Students', value: 42000, icon: <TeamOutlined />, color: '#722ed1' },
    { title: 'Avg Attendance', value: '92%', icon: <RiseOutlined />, color: '#52c41a' },
    { title: 'Scholarships', value: 3450, icon: <TrophyOutlined />, color: '#faad14' },
];

export default function Education() {
    return (
        <div style={{ padding: '0 8px' }}>
            <Title level={2}>Education Department</Title>

            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                {STATS.map((stat, i) => (
                    <Col xs={24} sm={12} md={6} key={i}>
                        <Card bordered={false} style={{ borderRadius: 8 }}>
                            <Statistic
                                title={stat.title}
                                value={stat.value}
                                prefix={<span style={{ color: stat.color, marginRight: 8 }}>{stat.icon}</span>}
                            />
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row gutter={[16, 16]}>
                <Col xs={24} md={12} lg={8}>
                    <Card bordered={false} style={{ borderRadius: 12 }}>
                        <ReactECharts option={attendanceOption} style={{ height: 300 }} />
                    </Card>
                </Col>
                <Col xs={24} md={12} lg={8}>
                    <Card bordered={false} style={{ borderRadius: 12 }}>
                        <ReactECharts option={genderOption} style={{ height: 300 }} />
                    </Card>
                </Col>
                <Col xs={24} md={24} lg={8}>
                    <Card bordered={false} style={{ borderRadius: 12 }}>
                        <ReactECharts option={trendOption} style={{ height: 300 }} />
                    </Card>
                </Col>
            </Row>

            <Card title="Key Initiatives" bordered={false} style={{ marginTop: 24, borderRadius: 12 }}>
                <Row gutter={[16, 16]}>
                    <Col span={8}>
                        <Card type="inner" title="Digital Classrooms">
                            <Tag color="green">95% Complete</Tag>
                            <p>Smart boards installed in 800 schools.</p>
                        </Card>
                    </Col>
                    <Col span={8}>
                        <Card type="inner" title="Mid-Day Meal">
                            <Tag color="blue">Monitoring Active</Tag>
                            <p>Daily reporting via SMS established.</p>
                        </Card>
                    </Col>
                    <Col span={8}>
                        <Card type="inner" title="Teacher Training">
                            <Tag color="orange">In Progress</Tag>
                            <p>Phase 2 training for Jhandutta block.</p>
                        </Card>
                    </Col>
                </Row>
            </Card>
        </div>
    );
}
