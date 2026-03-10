/**
 * CMO Portal - District Comparison Page
 * Side-by-side comparison of districts with charts
 */
import { useState } from 'react';
import { Row, Col, Typography, Card, Select, Table, Progress, Tag } from 'antd';
import {
    BarChartOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined
} from '@ant-design/icons';
import { HP_DISTRICTS } from '../../mockData/districts';

const { Title, Text } = Typography;
const { Option } = Select;

// Comparison metrics
const METRICS = [
    { key: 'healthScore', label: 'Health Score', suffix: '%', color: '#52c41a' },
    { key: 'grievancesOpen', label: 'Open Grievances', suffix: '', color: '#faad14' },
    { key: 'slaBreached', label: 'SLA Breched', suffix: '', color: '#ff4d4f' },
    { key: 'opdToday', label: 'OPD Today', suffix: '', color: '#1890ff' },
    { key: 'bedOccupancy', label: 'Bed Occupancy', suffix: '%', color: '#722ed1' },
];

function ComparisonBar({ district1, district2, metric }) {
    const val1 = metric.key === 'healthScore' ? district1[metric.key] : district1.kpis[metric.key];
    const val2 = metric.key === 'healthScore' ? district2[metric.key] : district2.kpis[metric.key];
    const max = Math.max(val1, val2);

    return (
        <div style={{ marginBottom: 24 }}>
            <Text strong>{metric.label}</Text>
            <Row gutter={16} style={{ marginTop: 8 }}>
                <Col span={11}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Text style={{ minWidth: 50 }}>{val1}{metric.suffix}</Text>
                        <Progress
                            percent={(val1 / max) * 100}
                            showInfo={false}
                            strokeColor={metric.color}
                            style={{ flex: 1 }}
                        />
                    </div>
                </Col>
                <Col span={2} style={{ textAlign: 'center' }}>
                    <Text type="secondary">vs</Text>
                </Col>
                <Col span={11}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Progress
                            percent={(val2 / max) * 100}
                            showInfo={false}
                            strokeColor={metric.color}
                            style={{ flex: 1 }}
                        />
                        <Text style={{ minWidth: 50 }}>{val2}{metric.suffix}</Text>
                    </div>
                </Col>
            </Row>
        </div>
    );
}

// All districts comparison table
const allDistrictsColumns = [
    {
        title: 'District',
        dataIndex: 'name',
        key: 'name',
        fixed: 'left',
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
        sorter: (a, b) => a.healthScore - b.healthScore,
        render: score => (
            <Progress
                percent={score}
                size="small"
                strokeColor={score >= 85 ? '#52c41a' : score >= 75 ? '#faad14' : '#ff4d4f'}
                style={{ width: 80 }}
            />
        )
    },
    {
        title: 'Grievances',
        dataIndex: ['kpis', 'grievancesOpen'],
        key: 'grievances',
        sorter: (a, b) => a.kpis.grievancesOpen - b.kpis.grievancesOpen,
    },
    {
        title: 'SLA Breach',
        dataIndex: ['kpis', 'slaBreached'],
        key: 'sla',
        sorter: (a, b) => a.kpis.slaBreached - b.kpis.slaBreached,
        render: val => <Text type={val > 10 ? 'danger' : 'warning'}>{val}</Text>
    },
    {
        title: 'OPD Today',
        dataIndex: ['kpis', 'opdToday'],
        key: 'opd',
        sorter: (a, b) => a.kpis.opdToday - b.kpis.opdToday,
        render: val => val.toLocaleString()
    },
    {
        title: 'Bed Occ.',
        dataIndex: ['kpis', 'bedOccupancy'],
        key: 'bed',
        sorter: (a, b) => a.kpis.bedOccupancy - b.kpis.bedOccupancy,
        render: val => `${val}%`
    },
    {
        title: 'Roads Closed',
        dataIndex: ['kpis', 'roadClosures'],
        key: 'roads',
        sorter: (a, b) => a.kpis.roadClosures - b.kpis.roadClosures,
        render: val => val > 0 ? <Tag color="orange">{val}</Tag> : <Text type="secondary">0</Text>
    },
    {
        title: 'Trend',
        dataIndex: 'trend',
        key: 'trend',
        render: trend => (
            trend === 'up' ? <Tag color="green"><ArrowUpOutlined /></Tag> :
                trend === 'down' ? <Tag color="red"><ArrowDownOutlined /></Tag> :
                    <Tag>—</Tag>
        )
    }
];

export default function DistrictComparison() {
    const [district1, setDistrict1] = useState(HP_DISTRICTS[0]); // Bilaspur default
    const [district2, setDistrict2] = useState(HP_DISTRICTS[1]); // Shimla default

    return (
        <div style={{ padding: '0 8px' }}>
            <Title level={2}>District Comparison</Title>
            <Text type="secondary">Compare key metrics across Himachal Pradesh districts</Text>

            {/* Two-District Comparison */}
            <Card
                title="📊 Head-to-Head Comparison"
                bordered={false}
                style={{ borderRadius: 12, marginTop: 24, marginBottom: 24 }}
            >
                <Row gutter={24} style={{ marginBottom: 24 }}>
                    <Col span={11}>
                        <Select
                            value={district1.id}
                            onChange={val => setDistrict1(HP_DISTRICTS.find(d => d.id === val))}
                            style={{ width: '100%' }}
                            size="large"
                        >
                            {HP_DISTRICTS.map(d => (
                                <Option key={d.id} value={d.id}>
                                    {d.name} {d.isLive && '🔴'}
                                </Option>
                            ))}
                        </Select>
                    </Col>
                    <Col span={2} style={{ textAlign: 'center', paddingTop: 8 }}>
                        <BarChartOutlined style={{ fontSize: 24, color: '#667eea' }} />
                    </Col>
                    <Col span={11}>
                        <Select
                            value={district2.id}
                            onChange={val => setDistrict2(HP_DISTRICTS.find(d => d.id === val))}
                            style={{ width: '100%' }}
                            size="large"
                        >
                            {HP_DISTRICTS.map(d => (
                                <Option key={d.id} value={d.id}>
                                    {d.name} {d.isLive && '🔴'}
                                </Option>
                            ))}
                        </Select>
                    </Col>
                </Row>

                <div style={{ padding: '0 16px' }}>
                    {METRICS.map(metric => (
                        <ComparisonBar
                            key={metric.key}
                            district1={district1}
                            district2={district2}
                            metric={metric}
                        />
                    ))}
                </div>
            </Card>

            {/* All Districts Table */}
            <Card
                title="📋 All Districts Overview"
                bordered={false}
                style={{ borderRadius: 12 }}
            >
                <Table
                    dataSource={HP_DISTRICTS.map(d => ({ ...d, key: d.id }))}
                    columns={allDistrictsColumns}
                    scroll={{ x: 900 }}
                    pagination={false}
                    size="middle"
                />
            </Card>
        </div>
    );
}
