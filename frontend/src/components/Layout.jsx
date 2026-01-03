/**
 * Samiksha Dashboard - App Layout (Standard Ant Design Structure)
 * Fixed Sider/Content Flex Issue
 */
import { Layout, Menu, Typography, Avatar, Dropdown, Button } from 'antd';
import {
    DashboardOutlined,
    AlertOutlined,
    HeartOutlined,
    CloudOutlined,
    UploadOutlined,
    FileTextOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    UserOutlined,
    LogoutOutlined,
    EnvironmentOutlined,
    ReadOutlined,
} from '@ant-design/icons';
import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ChatAssistant from './ChatAssistant';

// Remove external CSS reference to verify pure inline fix
// import './Layout.css'; 

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const menuItems = [
    { key: '/', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/education', icon: <ReadOutlined />, label: 'Education' },
    { key: '/grievances', icon: <AlertOutlined />, label: 'Grievances' },
    { key: '/health', icon: <HeartOutlined />, label: 'Health' },
    { key: '/weather', icon: <CloudOutlined />, label: 'Weather' },
    { key: '/map', icon: <EnvironmentOutlined />, label: 'Map View' },
    { type: 'divider' },
    { key: '/upload', icon: <UploadOutlined />, label: 'Upload Data' },
    { key: '/reports', icon: <FileTextOutlined />, label: 'Reports' },
];

export default function AppLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleMenuClick = ({ key }) => navigate(key);

    const userMenuItems = [
        { key: 'profile', icon: <UserOutlined />, label: user?.full_name || user?.username, disabled: true },
        { key: 'role', label: <Text type="secondary">{user?.role?.toUpperCase()}</Text>, disabled: true },
        { type: 'divider' },
        { key: 'logout', icon: <LogoutOutlined />, label: 'Logout', danger: true },
    ];

    const handleUserMenuClick = ({ key }) => {
        if (key === 'logout') {
            logout();
            navigate('/login');
        }
    };

    return (
        // OUTER LAYOUT - Viewport Height
        <Layout style={{ minHeight: '100vh', display: 'flex', flexDirection: 'row' }}>

            {/* SIDER - Fixed width or Collapsed width */}
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                width={250}
                collapsedWidth={80}
                style={{
                    background: '#1a1a2e',
                    borderRight: '1px solid #eee'
                }}
            >
                <div style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: 'rgba(255,255,255,0.05)' }}>
                    <span style={{ fontSize: '24px' }}>🧠</span>
                    {!collapsed && <span style={{ fontSize: '20px', fontWeight: 'bold', color: 'white' }}>Samiksha</span>}
                </div>

                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    onClick={handleMenuClick}
                    style={{ background: 'transparent', border: 'none', marginTop: '16px' }}
                />
            </Sider>

            {/* INNER LAYOUT - Takes remaining space */}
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
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{ fontSize: '16px' }}
                    />

                    <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenuClick }}>
                        <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '6px', background: '#f5f5f5' }}>
                            <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#667eea' }} size="small" />
                            <span style={{ fontWeight: 500 }}>{user?.username}</span>
                        </div>
                    </Dropdown>
                </Header>

                <Content style={{
                    margin: 0,
                    padding: '24px',
                    background: '#f5f7fa',
                    flex: 1, // Grow to fill space
                    width: '100%',
                    overflowY: 'auto'
                }}>
                    <Outlet />
                    <ChatAssistant />
                </Content>
            </Layout>
        </Layout>
    );
}
