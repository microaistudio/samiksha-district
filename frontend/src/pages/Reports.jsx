/**
 * Samiksha Dashboard - Reports
 */
import { Typography, Card, List, Button, Tag, Space } from 'antd';
import { FilePdfOutlined, DownloadOutlined, BarChartOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const REPORTS = [
    { title: 'Monthly District Governance Index - Dec 2025', date: 'Jan 01, 2026', type: 'PDF', size: '2.4 MB', tag: 'Monthly' },
    { title: 'Weekly Grievance Redressal Analysis', date: 'Jan 03, 2026', type: 'PDF', size: '1.1 MB', tag: 'Weekly' },
    { title: 'Health Sector Performance Report Q3', date: 'Dec 31, 2025', type: 'PDF', size: '4.5 MB', tag: 'Quarterly' },
    { title: 'Disaster Management Preparedness Review', date: 'Nov 15, 2025', type: 'PDF', size: '3.2 MB', tag: 'Ad-hoc' },
];

export default function Reports() {
    return (
        <div style={{ padding: '0 8px' }}>
            <Title level={2}>Generated Reports</Title>

            <Card bordered={false} style={{ borderRadius: 12 }}>
                <List
                    itemLayout="horizontal"
                    dataSource={REPORTS}
                    renderItem={(item) => (
                        <List.Item
                            actions={[<Button type="primary" icon={<DownloadOutlined />}>Download</Button>]}
                        >
                            <List.Item.Meta
                                avatar={<FilePdfOutlined style={{ fontSize: 32, color: '#ff4d4f' }} />}
                                title={<Space><Text strong>{item.title}</Text> <Tag color="blue">{item.tag}</Tag></Space>}
                                description={`${item.date} • ${item.size} • Prepared by District Planning Cell`}
                            />
                        </List.Item>
                    )}
                />
            </Card>
        </div>
    );
}
