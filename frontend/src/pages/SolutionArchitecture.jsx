/**
 * Samiksha Dashboard - Solution Architecture Page
 * Visual diagram showing NRT vs Periodic data flows
 */
import { useState } from 'react';
import { Typography, Card, Row, Col, Tag, Timeline, Tooltip, Badge, Divider } from 'antd';
import {
    ApiOutlined,
    CloudDownloadOutlined,
    FileExcelOutlined,
    ThunderboltOutlined,
    ClockCircleOutlined,
    DatabaseOutlined,
    RobotOutlined,
    DashboardOutlined,
    GlobalOutlined,
    CheckCircleOutlined,
    SyncOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// Data source configurations
const DATA_SOURCES = [
    {
        id: 'api',
        label: 'Govt APIs',
        icon: <ApiOutlined />,
        color: '#52c41a',
        examples: ['IMD Weather', 'CPGRAMS', 'eGov Services'],
        refreshType: 'NRT',
        refreshLabel: 'Near Real-Time',
        interval: 'Every 15 mins',
        description: 'Direct API integration with government portals that expose REST/SOAP endpoints.'
    },
    {
        id: 'scraping',
        label: 'Web Scrapers',
        icon: <CloudDownloadOutlined />,
        color: '#faad14',
        examples: ['NHM Health Portal', 'HP Govt Portal', 'eHospital'],
        refreshType: 'NRT',
        refreshLabel: 'Near Real-Time',
        interval: 'Hourly',
        description: 'Automated web scraping for portals without API access. Extracts structured data.'
    },
    {
        id: 'excel',
        label: 'Excel Uploads',
        icon: <FileExcelOutlined />,
        color: '#1890ff',
        examples: ['Health Dept', 'PWD', 'Revenue', 'Jal Shakti'],
        refreshType: 'Periodic',
        refreshLabel: 'Scheduled',
        interval: 'Daily/Weekly',
        description: 'Manual uploads from departments without online portals. Template-based validation.'
    }
];

const PROCESSING_STEPS = [
    { id: 'ingest', label: 'Data Ingestion', icon: <DatabaseOutlined />, color: '#722ed1' },
    { id: 'validate', label: 'Validation & Cleaning', icon: <CheckCircleOutlined />, color: '#13c2c2' },
    { id: 'store', label: 'Unified Data Store', icon: <DatabaseOutlined />, color: '#eb2f96' },
    { id: 'ai', label: 'AI Analysis', icon: <RobotOutlined />, color: '#667eea' }
];

const OUTPUT_SYSTEMS = [
    { id: 'dc', label: 'District Dashboards', sublabel: '12 Districts', icon: <DashboardOutlined />, color: '#1890ff' },
    { id: 'cmo', label: 'State Command Centre', sublabel: 'CMO Samiksha Portal', icon: <GlobalOutlined />, color: '#722ed1', isParent: true }
];

// Timeline data for 24-hour sync schedule
const TIMELINE_DATA = [
    { time: '00:00', api: true, scrape: true, excel: false },
    { time: '01:00', api: true, scrape: true, excel: false },
    { time: '06:00', api: true, scrape: true, excel: false },
    { time: '09:00', api: true, scrape: true, excel: true, excelNote: 'Health Dept Daily Upload' },
    { time: '09:30', api: true, scrape: true, excel: true, excelNote: 'PWD Upload' },
    { time: '12:00', api: true, scrape: true, excel: false },
    { time: '15:00', api: true, scrape: true, excel: false },
    { time: '18:00', api: true, scrape: true, excel: false },
    { time: '21:00', api: true, scrape: true, excel: false }
];

function SourceNode({ source, active }) {
    return (
        <Tooltip title={source.description}>
            <div style={{
                background: `${source.color}15`,
                border: `2px solid ${source.color}`,
                borderRadius: 16,
                padding: 16,
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                transform: active ? 'scale(1.02)' : 'scale(1)',
                boxShadow: active ? `0 4px 20px ${source.color}40` : 'none'
            }}>
                <div style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: source.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                    color: 'white',
                    margin: '0 auto 12px'
                }}>
                    {source.icon}
                </div>
                <Text strong style={{ display: 'block', fontSize: 14 }}>{source.label}</Text>
                <Tag color={source.refreshType === 'NRT' ? 'green' : 'blue'} style={{ marginTop: 8 }}>
                    {source.refreshType === 'NRT' ? <ThunderboltOutlined /> : <ClockCircleOutlined />}
                    {' '}{source.refreshLabel}
                </Tag>
                <div style={{ marginTop: 8 }}>
                    <Text type="secondary" style={{ fontSize: 12 }}>{source.interval}</Text>
                </div>
            </div>
        </Tooltip>
    );
}

function FlowArrow({ color, label, animated }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 8px' }}>
            <div style={{
                height: 4,
                width: 60,
                background: animated
                    ? `repeating-linear-gradient(90deg, ${color}, ${color} 8px, transparent 8px, transparent 16px)`
                    : color,
                borderRadius: 2,
                position: 'relative',
                animation: animated ? 'flowAnimation 1s linear infinite' : 'none'
            }}>
                <div style={{
                    position: 'absolute',
                    right: -8,
                    top: -6,
                    width: 0,
                    height: 0,
                    borderLeft: `12px solid ${color}`,
                    borderTop: '8px solid transparent',
                    borderBottom: '8px solid transparent'
                }} />
            </div>
            {label && <Text type="secondary" style={{ fontSize: 10, marginTop: 4 }}>{label}</Text>}
        </div>
    );
}

function ProcessingNode({ step }) {
    return (
        <div style={{
            background: `${step.color}15`,
            border: `1px solid ${step.color}40`,
            borderRadius: 12,
            padding: '12px 16px',
            textAlign: 'center',
            minWidth: 100
        }}>
            <div style={{ fontSize: 24, color: step.color, marginBottom: 4 }}>{step.icon}</div>
            <Text style={{ fontSize: 12 }}>{step.label}</Text>
        </div>
    );
}

function OutputNode({ system }) {
    return (
        <div style={{
            background: `linear-gradient(135deg, ${system.color}20, ${system.color}10)`,
            border: `2px solid ${system.color}`,
            borderRadius: 16,
            padding: 20,
            textAlign: 'center',
            transform: system.isParent ? 'scale(1.1)' : 'scale(1)',
            boxShadow: system.isParent ? '0 8px 30px rgba(114, 46, 209, 0.2)' : 'none',
            position: 'relative'
        }}>
            {system.isParent && (
                <Tag color="purple" style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)' }}>
                    COMMAND CENTRE
                </Tag>
            )}
            <div style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: system.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                color: 'white',
                margin: '0 auto 12px'
            }}>
                {system.icon}
            </div>
            <Text strong style={{ display: 'block' }}>{system.label}</Text>
            <Text type="secondary" style={{ fontSize: 12 }}>{system.sublabel}</Text>
        </div>
    );
}

export default function SolutionArchitecture() {
    const [activeSource, setActiveSource] = useState(null);

    return (
        <div style={{ padding: '0 8px' }}>
            <div style={{ marginBottom: 24 }}>
                <Title level={2}>Solution Architecture</Title>
                <Paragraph type="secondary">
                    Data collection from 3 sources with Near Real-Time (NRT) and Periodic synchronization
                </Paragraph>
            </div>

            {/* Main Flow Diagram */}
            <Card
                bordered={false}
                style={{ borderRadius: 16, marginBottom: 24 }}
                bodyStyle={{ padding: 32 }}
            >
                <Title level={4} style={{ marginBottom: 24, textAlign: 'center' }}>
                    🔄 Data Collection & Processing Flow
                </Title>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 16 }}>
                    {/* Sources Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {DATA_SOURCES.map(source => (
                            <div key={source.id} style={{ display: 'flex', alignItems: 'center' }}>
                                <SourceNode
                                    source={source}
                                    active={activeSource === source.id}
                                    onClick={() => setActiveSource(source.id)}
                                />
                                <FlowArrow
                                    color={source.color}
                                    label={source.interval}
                                    animated={source.refreshType === 'NRT'}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Processing Engine */}
                    <div style={{
                        background: 'linear-gradient(180deg, #667eea15, #764ba215)',
                        border: '2px dashed #667eea50',
                        borderRadius: 20,
                        padding: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 12,
                        alignItems: 'center',
                        overflow: 'hidden',
                        position: 'relative'
                    }}>
                        <div style={{
                            background: '#667eea',
                            color: 'white',
                            padding: '6px 24px',
                            borderBottomLeftRadius: 12,
                            borderBottomRightRadius: 12,
                            fontWeight: 600,
                            fontSize: 14,
                            marginBottom: 8,
                            boxShadow: '0 2px 8px rgba(102, 126, 234, 0.4)'
                        }}>
                            Samiksha Engine
                        </div>

                        <div style={{ padding: '0 24px 24px 24px' }}>
                            {PROCESSING_STEPS.map((step, idx) => (
                                <div key={step.id}>
                                    <ProcessingNode step={step} />
                                    {idx < PROCESSING_STEPS.length - 1 && (
                                        <div style={{
                                            width: 2,
                                            height: 12,
                                            background: '#d9d9d9',
                                            margin: '4px auto'
                                        }} />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Output Arrow to DC */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <FlowArrow color="#1890ff" animated label="Distributed" />
                    </div>

                    {/* DC Dashboard Node */}
                    <OutputNode system={OUTPUT_SYSTEMS[0]} />

                    {/* Arrow from DC to CMO */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 8px' }}>
                        <div style={{
                            height: 4,
                            width: 60,
                            background: 'repeating-linear-gradient(90deg, #722ed1, #722ed1 8px, transparent 8px, transparent 16px)',
                            borderRadius: 2,
                            animation: 'flowAnimation 1.5s linear infinite'
                        }} />
                        <Text type="secondary" style={{ fontSize: 10, marginTop: 4, fontWeight: 'bold', color: '#722ed1' }}>Aggregated</Text>
                    </div>

                    {/* CMO Portal Node (Quarterdeck) */}
                    <OutputNode system={OUTPUT_SYSTEMS[1]} />
                </div>
            </Card>

            {/* Data Sources Detail */}
            <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
                {DATA_SOURCES.map(source => (
                    <Col key={source.id} xs={24} md={8}>
                        <Card
                            bordered={false}
                            style={{
                                borderRadius: 12,
                                borderTop: `4px solid ${source.color}`,
                                height: '100%'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                                <div style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: 10,
                                    background: source.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 20,
                                    color: 'white'
                                }}>
                                    {source.icon}
                                </div>
                                <div>
                                    <Text strong>{source.label}</Text>
                                    <br />
                                    <Tag color={source.refreshType === 'NRT' ? 'green' : 'blue'}>
                                        {source.refreshType === 'NRT' ? '⚡' : '📅'} {source.interval}
                                    </Tag>
                                </div>
                            </div>
                            <Paragraph type="secondary" style={{ fontSize: 13 }}>
                                {source.description}
                            </Paragraph>
                            <Divider style={{ margin: '12px 0' }} />
                            <Text strong style={{ fontSize: 12 }}>Connected Sources:</Text>
                            <div style={{ marginTop: 8 }}>
                                {source.examples.map(ex => (
                                    <Tag key={ex} style={{ marginBottom: 4 }}>{ex}</Tag>
                                ))}
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* 24-Hour Sync Timeline */}
            <Card
                title="📅 24-Hour Sync Schedule"
                bordered={false}
                style={{ borderRadius: 12 }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 12, height: 12, background: '#52c41a', borderRadius: 2 }} />
                        <Text>API (continuous)</Text>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 12, height: 12, background: '#faad14', borderRadius: '50%' }} />
                        <Text>Web Scraping (hourly)</Text>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 12, height: 12, background: '#1890ff', borderRadius: 2 }} />
                        <Text>Excel Upload (scheduled)</Text>
                    </div>
                </div>

                <div style={{
                    background: '#fafafa',
                    borderRadius: 8,
                    padding: 16,
                    overflowX: 'auto'
                }}>
                    <div style={{ display: 'flex', gap: 8, minWidth: 'fit-content' }}>
                        {TIMELINE_DATA.map((t, idx) => (
                            <div key={idx} style={{ textAlign: 'center', minWidth: 80 }}>
                                <Text strong style={{ display: 'block', marginBottom: 8 }}>{t.time}</Text>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
                                    {/* API - continuous stream */}
                                    <div style={{
                                        width: 60,
                                        height: 8,
                                        background: 'linear-gradient(90deg, #52c41a, #73d13d)',
                                        borderRadius: 4
                                    }} />
                                    {/* Web Scraping - dot */}
                                    <div style={{
                                        width: 12,
                                        height: 12,
                                        background: '#faad14',
                                        borderRadius: '50%'
                                    }} />
                                    {/* Excel - only at scheduled times */}
                                    {t.excel ? (
                                        <Tooltip title={t.excelNote}>
                                            <div style={{
                                                width: 24,
                                                height: 24,
                                                background: '#1890ff',
                                                borderRadius: 4,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'white',
                                                fontSize: 12
                                            }}>
                                                <FileExcelOutlined />
                                            </div>
                                        </Tooltip>
                                    ) : (
                                        <div style={{ width: 24, height: 24 }} />
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            {/* CSS Animation for flow */}
            <style>{`
                @keyframes flowAnimation {
                    0% { background-position: 0 0; }
                    100% { background-position: 16px 0; }
                }
            `}</style>
        </div>
    );
}
