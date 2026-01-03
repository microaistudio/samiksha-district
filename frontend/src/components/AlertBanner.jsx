/**
 * Samiksha Dashboard - Alert Banner Component
 */
import { Alert, Space, Badge } from 'antd';
import {
    WarningOutlined,
    InfoCircleOutlined,
    CloseCircleOutlined,
    CheckCircleOutlined
} from '@ant-design/icons';
import './AlertBanner.css';

const alertIcons = {
    warning: <WarningOutlined />,
    info: <InfoCircleOutlined />,
    error: <CloseCircleOutlined />,
    success: <CheckCircleOutlined />,
};

export default function AlertBanner({ alerts = [] }) {
    if (!alerts.length) return null;

    const getAlertType = (type) => {
        const typeMap = {
            warning: 'warning',
            info: 'info',
            critical: 'error',
            success: 'success',
        };
        return typeMap[type] || 'info';
    };

    return (
        <div className="alert-banner-container">
            <Space direction="vertical" style={{ width: '100%' }} size="small">
                {alerts.map((alert) => (
                    <Alert
                        key={alert.id}
                        type={getAlertType(alert.type)}
                        icon={alertIcons[getAlertType(alert.type)]}
                        message={
                            <div className="alert-message">
                                <span className="alert-title">{alert.title}</span>
                                <Badge
                                    count={alert.department}
                                    style={{
                                        backgroundColor: '#1890ff',
                                        fontSize: '11px',
                                        marginLeft: 8,
                                    }}
                                />
                            </div>
                        }
                        description={alert.message}
                        showIcon
                        closable
                    />
                ))}
            </Space>
        </div>
    );
}
