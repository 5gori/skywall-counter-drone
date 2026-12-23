-- SKYWALL Detection Schema
-- Court-admissible evidence chain + site management

CREATE TABLE sites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    type TEXT CHECK (type IN ('prison', 'airport', 'vip', 'stadium', 'bank', 'datacenter', 'other')),
    monthly_fee_kes NUMERIC,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE detections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    site_id UUID REFERENCES sites(id),
    drone_type TEXT,
    threat_level TEXT,
    confidence NUMERIC,
    evidence_hash TEXT UNIQUE,
    sensors JSONB,
    latitude NUMERIC,
    longitude NUMERIC,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    detection_id UUID REFERENCES detections(id),
    escalated_to TEXT,
    status TEXT DEFAULT 'open',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_detections_site_time ON detections(site_id, created_at DESC);
CREATE INDEX idx_detections_hash ON detections(evidence_hash);
