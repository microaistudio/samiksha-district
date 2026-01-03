/**
 * Samiksha Dashboard - Upload Data
 */
import { Typography, Card, Upload, Button, message, List, Avatar, Row, Col } from 'antd';
import { InboxOutlined, FileExcelOutlined, HistoryOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Dragger } = Upload;

const props = {
    name: 'file',
    multiple: true,
    action: 'https://run.mocky.io/v3/435ba68c-13a3-44d3-a447-2228m', // Mock endpoint
    onChange(info) {
        const { status } = info.file;
        if (status !== 'uploading') {
            console.log(info.file, info.fileList);
        }
        if (status === 'done') {
            message.success(`${info.file.name} file uploaded successfully.`);
        } else if (status === 'error') {
            message.error(`${info.file.name} file upload failed.`);
        }
    },
    onDrop(e) {
        console.log('Dropped files', e.dataTransfer.files);
    },
};

const HISTORY = [
    { file: 'Health_Data_Dec2025.xlsx', user: 'CMO Bilaspur', date: '2 Jan 2026' },
    { file: 'PWD_Roads_Status.csv', user: 'XEN PWD', date: '1 Jan 2026' },
    { file: 'Revenue_Collection_Q3.xlsx', user: 'DRO', date: '30 Dec 2025' },
];

export default function UploadData() {
    return (
        <div style={{ padding: '0 8px' }}>
            <Title level={2}>Data Upload Portal</Title>

            <Row gutter={24}>
                <Col span={16}>
                    <Card title="Upload New Dataset" bordered={false} style={{ borderRadius: 12, marginBottom: 24 }}>
                        <Dragger {...props} style={{ padding: 40 }}>
                            <p className="ant-upload-drag-icon">
                                <InboxOutlined style={{ color: '#667eea' }} />
                            </p>
                            <p className="ant-upload-text">Click or drag file to this area to upload</p>
                            <p className="ant-upload-hint">
                                Support for a single or bulk upload. Strictly prohibit from uploading company data or other
                                band files. Accepted formats: .csv, .xlsx, .json
                            </p>
                        </Dragger>
                    </Card>
                </Col>
                <Col span={8}>
                    <Card title="Recent Uploads" bordered={false} style={{ borderRadius: 12 }}>
                        <List
                            itemLayout="horizontal"
                            dataSource={HISTORY}
                            renderItem={(item) => (
                                <List.Item>
                                    <List.Item.Meta
                                        avatar={<Avatar icon={<FileExcelOutlined />} style={{ backgroundColor: '#207720' }} />}
                                        title={item.file}
                                        description={`${item.user} • ${item.date}`}
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}
