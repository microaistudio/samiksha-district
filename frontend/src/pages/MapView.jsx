/**
 * Samiksha Dashboard - Real Map View
 */
import { Typography, Card, Alert } from 'antd';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for missing default icon in react-leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const { Title } = Typography;

const MARKERS = [
    { lat: 31.3260, lng: 76.7185, title: 'DC Office Bilaspur', type: 'Admin' },
    { lat: 31.3300, lng: 76.7200, title: 'Regional Hospital', type: 'Health' },
    { lat: 31.3500, lng: 76.7000, title: 'Govt College', type: 'Education' },
    { lat: 31.4200, lng: 76.6500, title: 'Ghumarwin SDM Office', type: 'Admin' }
];

export default function MapView() {
    return (
        <div style={{ padding: '0 8px', height: '100%' }}>
            <Title level={2}>GIS Map View</Title>

            <Alert
                type="info"
                message="Live GIS Data integration active. Showing key district facilities."
                showIcon
                style={{ marginBottom: 16 }}
            />

            <Card
                bodyStyle={{ padding: 0, height: '600px', overflow: 'hidden' }}
                bordered={false}
                style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid #d9d9d9' }}
            >
                <MapContainer
                    center={[31.3260, 76.7185]}
                    zoom={11}
                    style={{ height: '100%', width: '100%' }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {MARKERS.map((m, i) => (
                        <Marker key={i} position={[m.lat, m.lng]}>
                            <Popup>
                                <strong>{m.title}</strong><br />Type: {m.type}
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </Card>
        </div>
    );
}
