export interface Prediction {
    vehicle_id: string;
    component: string;
    failure_probability: number;
    confidence_score: number;
    remaining_useful_life_days: number;
    recommended_action: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface ServiceCenter {
    id: string;
    name: string;
    distance: string;
}

export interface AppointmentSlot {
    time: string;
    available: boolean;
}

export interface TranscriptLine {
    speaker: 'Agent' | 'Customer';
    text: string;
    timestamp: string;
}
