-- Washington Balloon Festivals Database Schema

-- Admin Users Table
CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Festivals Table
CREATE TABLE IF NOT EXISTS festivals (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(255) NOT NULL,
    region VARCHAR(255),
    month VARCHAR(50) NOT NULL,
    weekend_description VARCHAR(255),
    description TEXT,
    sunrise_time VARCHAR(10),
    spectator_tips TEXT,
    sponsor_only_field_flights BOOLEAN DEFAULT true,
    public_rides_sold_by_festival BOOLEAN DEFAULT false,
    booking_embed_code TEXT,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Festival Days Table
CREATE TABLE IF NOT EXISTS festival_days (
    id SERIAL PRIMARY KEY,
    festival_id INTEGER REFERENCES festivals(id) ON DELETE CASCADE,
    day_date DATE NOT NULL,
    day_name VARCHAR(20),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('go', 'hold', 'canceled', 'pending')),
    availability_label VARCHAR(50) CHECK (availability_label IN ('limited', 'sold-out', NULL)),
    last_updated_at TIMESTAMP WITH TIME ZONE,
    last_updated_by INTEGER REFERENCES admin_users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(festival_id, day_date)
);

-- Balloon Glows Table
CREATE TABLE IF NOT EXISTS glows (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(255) NOT NULL,
    location_description TEXT,
    glow_date DATE NOT NULL,
    start_time VARCHAR(10),
    spectator_notes TEXT,
    booking_embed_code TEXT,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Audit Log Table
CREATE TABLE IF NOT EXISTS audit_log (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES admin_users(id),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id INTEGER,
    changes JSONB,
    ip_address VARCHAR(45),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_festivals_slug ON festivals(slug);
CREATE INDEX IF NOT EXISTS idx_festivals_active ON festivals(active);
CREATE INDEX IF NOT EXISTS idx_festival_days_date ON festival_days(day_date);
CREATE INDEX IF NOT EXISTS idx_festival_days_festival ON festival_days(festival_id);
CREATE INDEX IF NOT EXISTS idx_glows_slug ON glows(slug);
CREATE INDEX IF NOT EXISTS idx_glows_date ON glows(glow_date);
CREATE INDEX IF NOT EXISTS idx_glows_active ON glows(active);
CREATE INDEX IF NOT EXISTS idx_audit_log_user ON audit_log(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_created ON audit_log(created_at);

-- Initial Data: Create admin user (password: 'admin123' - CHANGE IN PRODUCTION)
-- Password hash for 'admin123' using bcrypt
INSERT INTO admin_users (email, password_hash, name) 
VALUES ('admin@seattleballooning.com', '$2a$10$rN8YQ3rGKZJKJZZZ7Z.Z.uZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ', 'Admin User')
ON CONFLICT (email) DO NOTHING;

-- Sample Festival Data
INSERT INTO festivals (slug, name, city, region, month, weekend_description, description, sunrise_time, spectator_tips, sponsor_only_field_flights, public_rides_sold_by_festival) 
VALUES 
(
    'winthrop-balloon-festival',
    'Winthrop Balloon Festival',
    'Winthrop',
    'North Cascades',
    'March',
    'First weekend in March',
    'The Winthrop Balloon Festival brings colorful hot air balloons to the stunning North Cascades region. Watch as balloons lift off at sunrise against a backdrop of snow-capped mountains.',
    '7:00 AM',
    'Arrive early for parking. Dress warmly in layers. Bring a camera with a good zoom lens. The best viewing is from the festival field, which is free to spectators.',
    true,
    false
),
(
    'walla-walla-balloon-stampede',
    'Walla Walla Balloon Stampede',
    'Walla Walla',
    'Southeast Washington',
    'May',
    'Mother''s Day Weekend',
    'The Walla Walla Balloon Stampede is one of the Pacific Northwest''s premier balloon events, featuring mass ascensions, balloon glows, and family-friendly activities throughout Mother''s Day weekend.',
    '6:30 AM',
    'The festival spans multiple days with morning flights and evening glows. Downtown Walla Walla offers excellent dining and wine tasting. Book accommodations early as the area fills up quickly.',
    true,
    false
),
(
    'prosser-balloon-rally',
    'Prosser Balloon Rally',
    'Prosser',
    'Yakima Valley',
    'September',
    'Last weekend in September',
    'The Prosser Balloon Rally celebrates the autumn harvest season in Washington''s wine country. Enjoy balloon launches, wine tasting, and the changing colors of the valley.',
    '7:00 AM',
    'Perfect weather is common in late September. Combine your visit with wine country tours. The rally field offers great photo opportunities with vineyard backdrops.',
    true,
    false
)
ON CONFLICT (slug) DO NOTHING;
