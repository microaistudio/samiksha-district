/**
 * Samiksha Dashboard - Grievances Page
 */
import { useState } from 'react';
import { Row, Col, Typography, Card, Table, Tag, Statistic, Button, Select } from 'antd';
import {
    FileTextOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    WarningOutlined,
    SearchOutlined,
    DownloadOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

// MOCK DATA for Grievances
const STATS = [
    { title: 'Total Registered', value: 124, icon: <FileTextOutlined />, color: '#1890ff' },
    { title: 'Resolved Today', value: 12, icon: <CheckCircleOutlined />, color: '#52c41a' },
    { title: 'Pending > 7 Days', value: 45, icon: <ClockCircleOutlined />, color: '#faad14' },
    { title: 'Critical SLA Breach', value: 5, icon: <WarningOutlined />, color: '#ff4d4f' },
];

const DATA = [
    { key: '1', id: 'GR-2026-001', dept: 'Jal Shakti', subject: 'Water Supply disruption in Ward 4', status: 'In Progress', priority: 'High', date: '2026-01-02', sla: '2 Days Left' },
    { key: '2', id: 'GR-2026-002', dept: 'PWD', subject: 'Pothole repair on NH-21', status: 'Pending', priority: 'Medium', date: '2026-01-01', sla: 'Overdue (-1 Day)' },
    { key: '3', id: 'GR-2026-003', dept: 'Electricity', subject: 'Voltage fluctuation in Industrial Area', status: 'Resolved', priority: 'Low', date: '2025-12-30', sla: 'Met' },
    { key: '4', id: 'GR-2026-004', dept: 'Health', subject: 'Medicine shortage in CHC Ghumarwin', status: 'Open', priority: 'Critical', date: '2026-01-03', sla: '4 Hours Left' },
    { key: '5', id: 'GR-2026-005', dept: 'Jal Shakti', subject: 'Pipeline leakage near Bus Stand', status: 'In Progress', priority: 'High', date: '2026-01-02', sla: '1 Day Left' },
];

const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', render: text => <a>{text}</a> },
    { title: 'Department', dataIndex: 'dept', key: 'dept' },
    { title: 'Subject', dataIndex: 'subject', key: 'subject', width: '30%' },
    {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        render: status => {
            let color = status === 'Resolved' ? 'green' : status === 'In Progress' ? 'blue' : 'orange';
            return <Tag color={color}>{status.toUpperCase()}</Tag>;
        }
    },
    {
        title: 'Priority',
        dataIndex: 'priority',
        key: 'priority',
        render: p => (
            <Tag color={p === 'Critical' ? 'red' : p === 'High' ? 'orange' : 'blue'}>
                {p}
            </Tag>
        )
    },
    { title: 'Date', dataIndex: 'date', key: 'date' },
    {
        title: 'SLA Status',
        dataIndex: 'sla',
        key: 'sla',
        render: text => <Text type={text.includes('Overdue') ? 'danger' : 'secondary'}>{text}</Text>
    },
];

export default function Grievances() {
    return (
        <div style={{ padding: '0 8px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                    <Title level={2} style={{ margin: 0 }}>Public Grievances</Title>
                    <Text type="secondary">Track, analyze and resolve citizen complaints</Text>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <Button icon={<SearchOutlined />}>Filter</Button>
                    <Button type="primary" icon={<DownloadOutlined />}>Export Report</Button>
                </div>
            </div>

            {/* Stats Row */}
            <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
                {STATS.map((stat, i) => (
                    <Col xs={24} sm={12} md={6} key={i}>
                        <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                            <Statistic
                                title={stat.title}
                                value={stat.value}
                                prefix={<span style={{ color: stat.color, marginRight: '8px' }}>{stat.icon}</span>}
                                valueStyle={{ fontWeight: 'bold' }}
                            />
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Filters & Table */}
            <Card bordered={false} style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <div style={{ marginBottom: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <Select defaultValue="All Departments" style={{ width: 200 }}>
                        <Option value="All Departments">All Departments</Option>
                        <Option value="Jal Shakti">Jal Shakti</Option>
                        <Option value="PWD">PWD</Option>
                        <Option value="Health">Health</Option>
                        <Option value="Electricity">Electricity</Option>
                    </Select>
                    <Select defaultValue="All Status" style={{ width: 150 }}>
                        <Option value="All Status">All Status</Option>
                        <Option value="Open">Open</Option>
                        <Option value="In Progress">In Progress</Option>
                        <Option value="Resolved">Resolved</Option>
                    </Select>
                </div>

                <Table
                    columns={columns}
                    dataSource={DATA}
                    pagination={{ pageSize: 5 }}
                />
            </Card>
        </div>
    );
}
