/**
 * CMO Portal - Layout Component
 * State-level navigation with HP branding
 */
import { Layout, Menu, Typography, Avatar, Dropdown, Button, Tag } from 'antd';
import {
    GlobalOutlined,
    DashboardOutlined,
    BarChartOutlined,
    FileTextOutlined,
    BellOutlined,
    UserOutlined,
    LogoutOutlined,
    SwapOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    ApartmentOutlined
} from '@ant-design/icons';
import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const menuItems = [
    {
        key: '/cmo',
        icon: <DashboardOutlined style={{ fontSize: 20 }} />,
        label: <span style={{ fontSize: 16, fontWeight: 500 }}>State Overview</span>
    },
    {
        key: '/cmo/comparison',
        icon: <BarChartOutlined style={{ fontSize: 20 }} />,
        label: <span style={{ fontSize: 16, fontWeight: 500 }}>District Comparison</span>
    },
    {
        key: '/cmo/reports',
        icon: <FileTextOutlined style={{ fontSize: 20 }} />,
        label: <span style={{ fontSize: 16, fontWeight: 500 }}>CM Reports</span>
    },
    {
        key: '/cmo/architecture',
        icon: <ApartmentOutlined style={{ fontSize: 20 }} />,
        label: <span style={{ fontSize: 16, fontWeight: 500 }}>Architecture</span>
    },
    {
        key: '/cmo/alerts',
        icon: <BellOutlined style={{ fontSize: 20, color: '#ff4d4f' }} />,
        label: <span style={{ fontSize: 16, fontWeight: 500 }}>State Alerts</span>
    },
];

export default function CMOLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleMenuClick = ({ key }) => navigate(key);

    const userMenuItems = [
        { key: 'profile', icon: <UserOutlined />, label: user?.full_name || 'CMO User', disabled: true },
        { key: 'role', label: <Text type="secondary">STATE VIEWER</Text>, disabled: true },
        { type: 'divider' },
        { key: 'switch', icon: <SwapOutlined />, label: 'Switch to District View' },
        { type: 'divider' },
        { key: 'logout', icon: <LogoutOutlined />, label: 'Logout', danger: true },
    ];

    const handleUserMenuClick = ({ key }) => {
        if (key === 'logout') {
            logout();
            navigate('/login');
        } else if (key === 'switch') {
            navigate('/');
        }
    };

    return (
        <Layout style={{ minHeight: '100vh', display: 'flex', flexDirection: 'row' }}>
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                width={260}
                collapsedWidth={80}
                style={{
                    background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
                    borderRight: '1px solid #eee',
                    height: '100vh',
                    position: 'sticky',
                    top: 0,
                    left: 0,
                    zIndex: 10
                }}
            >
                {/* HP CMO Branding */}
                <div style={{
                    height: '80px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    background: 'rgba(255,255,255,0.05)',
                    borderBottom: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <div style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24
                    }}>
                        🏛️
                    </div>
                    {!collapsed && (
                        <div>
                            <Text style={{ color: 'white', fontWeight: 700, fontSize: 16, display: 'block' }}>
                                CMO Samiksha Portal
                            </Text>
                            <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11, display: 'block' }}>
                                Himachal Pradesh
                            </Text>
                            <Tag color="orange" style={{ marginTop: 4, fontSize: 9 }}>🚀 FUTURE ROADMAP</Tag>
                        </div>
                    )}
                </div>

                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    onClick={handleMenuClick}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        marginTop: '24px',
                        padding: '0 8px',
                        fontSize: 16
                    }}
                />

                {/* Quick Switch to District */}
                {!collapsed && (
                    <div style={{
                        position: 'absolute',
                        bottom: 24,
                        left: 16,
                        right: 16
                    }}>
                        <Button
                            type="primary"
                            icon={<SwapOutlined />}
                            block
                            size="large"
                            onClick={() => navigate('/')}
                            style={{
                                background: 'linear-gradient(135deg, #52c41a, #389e0d)',
                                border: 'none',
                                fontWeight: 600,
                                height: 44,
                                borderRadius: 8
                            }}
                        >
                            ← District Dashboard
                        </Button>
                    </div>
                )}
            </Sider>

            <Layout style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <Header style={{
                    padding: '0 24px',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid #f0f0f0',
                    height: '64px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <Button
                            type="text"
                            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                            onClick={() => setCollapsed(!collapsed)}
                            style={{ fontSize: '16px' }}
                        />
                        <Tag color="purple">STATE LEVEL PORTAL</Tag>
                    </div>

                    <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenuClick }}>
                        <div style={{
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '6px 12px',
                            borderRadius: '6px',
                            background: '#f5f5f5'
                        }}>
                            <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#722ed1' }} size="small" />
                            <span style={{ fontWeight: 500 }}>{user?.username || 'CMO User'}</span>
                        </div>
                    </Dropdown>
                </Header>

                <Content style={{
                    margin: 0,
                    padding: '24px',
                    background: '#f5f7fa',
                    flex: 1,
                    width: '100%',
                    overflowY: 'auto'
                }}>
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
}
