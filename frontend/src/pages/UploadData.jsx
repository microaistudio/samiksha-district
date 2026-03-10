/**
 * Samiksha Dashboard - Enhanced Upload Data Portal
 * Department-wise templates, scheduling, and integration status
 */
import { useState } from 'react';
import { Typography, Card, Upload, Button, message, List, Avatar, Row, Col, Select, Tag, Table, Progress, Divider, Timeline } from 'antd';
import {
    InboxOutlined,
    FileExcelOutlined,
    DownloadOutlined,
    ClockCircleOutlined,
    CheckCircleOutlined,
    CalendarOutlined,
    SyncOutlined,
    ApiOutlined,
    CloudDownloadOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Dragger } = Upload;
const { Option } = Select;

// Department configuration with templates
const DEPARTMENTS = [
    { key: 'health', name: 'Health (CMO)', schedule: 'Daily', nextUpload: '9:00 AM', template: 'health_template.xlsx', color: '#52c41a' },
    { key: 'pwd', name: 'PWD Division', schedule: 'Weekly', nextUpload: 'Monday 10:00 AM', template: 'pwd_template.xlsx', color: '#1890ff' },
    { key: 'revenue', name: 'Revenue Department', schedule: 'Weekly', nextUpload: 'Monday 11:00 AM', template: 'revenue_template.xlsx', color: '#722ed1' },
    { key: 'jalshakti', name: 'Jal Shakti', schedule: 'Daily', nextUpload: '9:30 AM', template: 'jalshakti_template.xlsx', color: '#13c2c2' },
    { key: 'education', name: 'Education (DEO)', schedule: 'Monthly', nextUpload: '1st of Month', template: 'education_template.xlsx', color: '#faad14' },
    { key: 'electricity', name: 'Electricity (HPSEB)', schedule: 'Weekly', nextUpload: 'Friday 5:00 PM', template: 'electricity_template.xlsx', color: '#eb2f96' },
];

// Recent uploads with status
const HISTORY = [
    { file: 'Health_Data_Jan4.xlsx', user: 'CMO Bilaspur', date: 'Today 9:00 AM', status: 'validated', records: 89 },
    { file: 'PWD_Roads_Status.csv', user: 'XEN PWD', date: 'Today 9:30 AM', status: 'validated', records: 45 },
    { file: 'Revenue_Collection_Q4.xlsx', user: 'DRO', date: 'Yesterday', status: 'validated', records: 234 },
    { file: 'JalShakti_Water_Supply.xlsx', user: 'EE Jal Shakti', date: 'Yesterday', status: 'pending', records: 67 },
];

// Integration status summary
const INTEGRATION_STATUS = [
    { source: 'API Integration', icon: <ApiOutlined />, count: 3, status: 'active', color: '#52c41a' },
    { source: 'Web Scraping', icon: <CloudDownloadOutlined />, count: 3, status: 'active', color: '#faad14' },
    { source: 'Excel Uploads', icon: <FileExcelOutlined />, count: 6, status: 'scheduled', color: '#1890ff' },
];

export default function UploadData() {
    const [selectedDept, setSelectedDept] = useState(null);

    const uploadProps = {
        name: 'file',
        multiple: false,
        accept: '.csv,.xlsx,.xls,.json',
        beforeUpload: (file) => {
            message.info(`Uploading ${file.name} for ${selectedDept ? DEPARTMENTS.find(d => d.key === selectedDept)?.name : 'General'}`);
            // Mock upload - in real app would POST to backend
            setTimeout(() => {
                message.success(`${file.name} uploaded and validated successfully!`);
            }, 1500);
            return false; // Prevent actual upload for demo
        }
    };

    const selectedDeptInfo = DEPARTMENTS.find(d => d.key === selectedDept);

    return (
        <div style={{ padding: '0 8px' }}>
            <div style={{ marginBottom: 24 }}>
                <Title level={2}>Data Upload Portal</Title>
                <Paragraph type="secondary">
                    Upload department data using standardized templates. Data is validated and integrated into the dashboard.
                </Paragraph>
            </div>

            <Row gutter={24}>
                {/* Main Upload Area */}
                <Col xs={24} lg={16}>
                    {/* Department Selector */}
                    <Card bordered={false} style={{ borderRadius: 12, marginBottom: 24 }}>
                        <div style={{ marginBottom: 16 }}>
                            <Text strong style={{ fontSize: 16 }}>Step 1: Select Department</Text>
                        </div>
                        <Select
                            placeholder="Select your department..."
                            style={{ width: '100%' }}
                            size="large"
                            value={selectedDept}
                            onChange={setSelectedDept}
                        >
                            {DEPARTMENTS.map(dept => (
                                <Option key={dept.key} value={dept.key}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span>{dept.name}</span>
                                        <Tag color={dept.color}>{dept.schedule}</Tag>
                                    </div>
                                </Option>
                            ))}
                        </Select>

                        {selectedDeptInfo && (
                            <div style={{ marginTop: 16, padding: 16, background: '#f5f5f5', borderRadius: 8 }}>
                                <Row gutter={16}>
                                    <Col span={12}>
                                        <Text type="secondary">Upload Schedule:</Text>
                                        <br />
                                        <Tag icon={<ClockCircleOutlined />} color={selectedDeptInfo.color}>
                                            {selectedDeptInfo.schedule}
                                        </Tag>
                                    </Col>
                                    <Col span={12}>
                                        <Text type="secondary">Next Expected:</Text>
                                        <br />
                                        <Text strong>{selectedDeptInfo.nextUpload}</Text>
                                    </Col>
                                </Row>
                                <Divider style={{ margin: '12px 0' }} />
                                <Button
                                    type="dashed"
                                    icon={<DownloadOutlined />}
                                    block
                                    onClick={() => message.info(`Downloading ${selectedDeptInfo.template}...`)}
                                >
                                    Download Template: {selectedDeptInfo.template}
                                </Button>
                            </div>
                        )}
                    </Card>

                    {/* Upload Area */}
                    <Card
                        title="Step 2: Upload Data File"
                        bordered={false}
                        style={{ borderRadius: 12 }}
                    >
                        <Dragger {...uploadProps} style={{ padding: 24 }} disabled={!selectedDept}>
                            <p className="ant-upload-drag-icon">
                                <InboxOutlined style={{ color: selectedDept ? '#667eea' : '#d9d9d9' }} />
                            </p>
                            <p className="ant-upload-text">
                                {selectedDept ? 'Click or drag file to upload' : 'Please select a department first'}
                            </p>
                            <p className="ant-upload-hint">
                                Supported formats: .xlsx, .csv, .json • Max size: 10MB
                            </p>
                        </Dragger>

                        {selectedDept && (
                            <div style={{ marginTop: 16, padding: 12, background: '#e6f7ff', borderRadius: 8, border: '1px solid #91d5ff' }}>
                                <Text>
                                    <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
                                    Files will be automatically validated against the {selectedDeptInfo?.name} schema
                                </Text>
                            </div>
                        )}
                    </Card>
                </Col>

                {/* Sidebar */}
                <Col xs={24} lg={8}>
                    {/* Integration Status */}
                    <Card
                        title="📡 Integration Status"
                        bordered={false}
                        style={{ borderRadius: 12, marginBottom: 24 }}
                    >
                        {INTEGRATION_STATUS.map((item, idx) => (
                            <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <span style={{ color: item.color, fontSize: 18 }}>{item.icon}</span>
                                    <Text>{item.source}</Text>
                                </div>
                                <div>
                                    <Tag color={item.color}>{item.count} sources</Tag>
                                    <Tag color={item.status === 'active' ? 'green' : 'blue'}>
                                        {item.status === 'active' ? <SyncOutlined spin /> : <CalendarOutlined />}
                                        {' '}{item.status.toUpperCase()}
                                    </Tag>
                                </div>
                            </div>
                        ))}
                    </Card>

                    {/* Recent Uploads */}
                    <Card
                        title="📄 Recent Uploads"
                        bordered={false}
                        style={{ borderRadius: 12 }}
                    >
                        <List
                            itemLayout="horizontal"
                            dataSource={HISTORY}
                            renderItem={(item) => (
                                <List.Item>
                                    <List.Item.Meta
                                        avatar={<Avatar icon={<FileExcelOutlined />} style={{ backgroundColor: '#207720' }} />}
                                        title={
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Text ellipsis style={{ maxWidth: 150 }}>{item.file}</Text>
                                                <Tag color={item.status === 'validated' ? 'green' : 'orange'} style={{ fontSize: 10 }}>
                                                    {item.status === 'validated' ? <CheckCircleOutlined /> : <ClockCircleOutlined />}
                                                    {' '}{item.records} rows
                                                </Tag>
                                            </div>
                                        }
                                        description={`${item.user} • ${item.date}`}
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>

                    {/* Upload Schedule */}
                    <Card
                        title="📅 Today's Schedule"
                        bordered={false}
                        style={{ borderRadius: 12, marginTop: 24 }}
                    >
                        <Timeline
                            items={DEPARTMENTS.filter(d => d.schedule === 'Daily').map(d => ({
                                color: d.color,
                                children: (
                                    <div>
                                        <Text strong>{d.nextUpload}</Text>
                                        <br />
                                        <Text type="secondary">{d.name}</Text>
                                    </div>
                                )
                            }))}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}

