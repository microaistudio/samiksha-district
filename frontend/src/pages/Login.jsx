/**
 * Samiksha Dashboard - Login Page (Fixed with Inline Styles)
 * Using inline styles to guarantee centering and bypass CSS cache issues
 */
import { useState } from 'react';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const { Title, Text, Paragraph } = Typography;

export default function Login() {
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            setLoading(true);
            await login(values.username, values.password);
            message.success('Welcome to Samiksha Dashboard!');
            navigate('/');
        } catch (error) {
            console.error('Login error:', error);
            message.error(error.response?.data?.detail || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Inline styles to force layout
    const styles = {
        container: {
            minHeight: '100vh',
            width: '100vw',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #1a1a2e 100%)',
            padding: '20px',
            position: 'fixed', // Force full screen
            top: 0,
            left: 0,
            zIndex: 1000
        },
        card: {
            width: '100%',
            maxWidth: '450px',
            borderRadius: '16px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            overflow: 'hidden',
            border: 'none',
            background: 'white'
        },
        header: {
            textAlign: 'center',
            marginBottom: '30px'
        },
        logo: {
            fontSize: '48px',
            marginBottom: '10px'
        },
        title: {
            margin: 0,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 800,
            fontSize: '32px'
        },
        subtitle: {
            color: '#666',
            fontSize: '14px',
            marginTop: '5px'
        },
        button: {
            height: '48px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            fontSize: '16px',
            fontWeight: 600,
            borderRadius: '8px',
            marginTop: '10px'
        },
        creds: {
            marginTop: '25px',
            padding: '15px',
            background: '#f7f9fc',
            borderRadius: '8px',
            fontSize: '12px',
            textAlign: 'center',
            border: '1px solid #eee'
        }
    };

    return (
        <div style={styles.container}>
            <Card style={styles.card} bordered={false}>
                <div style={styles.header}>
                    <div style={styles.logo}>🧠</div>
                    <h1 style={styles.title}>Samiksha</h1>
                    <div style={styles.subtitle}>District Intelligence Dashboard</div>
                    <div style={{ fontSize: '12px', color: '#999' }}>Bilaspur, Himachal Pradesh</div>
                </div>

                <Form
                    name="login"
                    onFinish={onFinish}
                    layout="vertical"
                    requiredMark={false}
                    size="large"
                >
                    <Form.Item
                        name="username"
                        rules={[{ required: true, message: 'Please enter username' }]}
                    >
                        <Input
                            prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
                            placeholder="Username"
                            style={{ borderRadius: '8px' }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: 'Please enter password' }]}
                    >
                        <Input.Password
                            prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                            placeholder="Password"
                            style={{ borderRadius: '8px' }}
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            block
                            loading={loading}
                            style={styles.button}
                        >
                            Sign In
                        </Button>
                    </Form.Item>
                </Form>

                <div style={styles.creds}>
                    <div style={{ fontWeight: 600, marginBottom: '5px', color: '#555' }}>POC Demo Credentials:</div>
                    <code style={{ display: 'block', marginBottom: '4px', color: '#333' }}>dc_bilaspur / samiksha2026</code>
                    <code style={{ display: 'block', color: '#333' }}>viewer / samiksha2026</code>
                </div>
            </Card>

            <div style={{ position: 'absolute', bottom: '20px', color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>
                v2.1 Stable • Built for Bilaspur
            </div>
        </div>
    );
}
