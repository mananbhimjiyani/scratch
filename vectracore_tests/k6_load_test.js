import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
    vus: 100,
    duration: '30s',
};

export default function () {
    const payload = JSON.stringify({
        vehicle_id: 'HERO1',
        timestamp: '2025-01-01T12:00:00Z',
        telematics: { brakes: { pad_wear: 50 } },
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post('http://localhost:8000/api/v1/telematics/ingest', payload, params);

    check(res, {
        'is status 200': (r) => r.status === 200,
        'latency < 500ms': (r) => r.timings.duration < 500,
    });

    sleep(1);
}
