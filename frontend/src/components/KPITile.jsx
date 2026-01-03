/**
 * Samiksha Dashboard - KPI Tile Component
 */
import { Card, Statistic, Tag, Tooltip } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, MinusOutlined } from '@ant-design/icons';
import './KPITile.css';

const statusColors = {
    normal: '#52c41a',
    warning: '#faad14',
    critical: '#ff4d4f',
};

const trendIcons = {
    up: <ArrowUpOutlined />,
    down: <ArrowDownOutlined />,
    stable: <MinusOutlined />,
};

export default function KPITile({
    title,
    value,
    unit = '',
    trend = 'stable',
    trendValue = 0,
    status = 'normal',
    lastUpdated,
    onClick,
}) {
    const getTrendColor = () => {
        if (trend === 'up') return trendValue > 0 ? '#52c41a' : '#ff4d4f';
        if (trend === 'down') return trendValue < 0 ? '#52c41a' : '#ff4d4f';
        return '#8c8c8c';
    };

    return (
        <Card
            className={`kpi-tile kpi-tile-${status}`}
            onClick={onClick}
            hoverable={!!onClick}
        >
            <div className="kpi-header">
                <span className="kpi-title">{title}</span>
                <Tag color={statusColors[status]} className="kpi-status-tag">
                    {status}
                </Tag>
            </div>

            <Statistic
                value={value}
                suffix={unit}
                valueStyle={{
                    fontSize: '2rem',
                    fontWeight: 600,
                    color: status === 'critical' ? '#ff4d4f' : undefined,
                }}
            />

            <div className="kpi-footer">
                <Tooltip title={`${Math.abs(trendValue)}% vs last period`}>
                    <span className="kpi-trend" style={{ color: getTrendColor() }}>
                        {trendIcons[trend]}
                        <span className="trend-value">
                            {trendValue > 0 ? '+' : ''}{trendValue}%
                        </span>
                    </span>
                </Tooltip>

                {lastUpdated && (
                    <span className="kpi-updated">
                        {new Date(lastUpdated).toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </span>
                )}
            </div>
        </Card>
    );
}
