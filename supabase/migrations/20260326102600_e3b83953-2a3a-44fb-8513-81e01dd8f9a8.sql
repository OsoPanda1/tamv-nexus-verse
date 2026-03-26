
-- RDM Digital Tables: Places, Businesses, Events, Routes, Posts

CREATE TABLE IF NOT EXISTS public.rdm_places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  description TEXT,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  rating NUMERIC(2,1) DEFAULT 4.5,
  image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.rdm_businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'comercio',
  description TEXT,
  address TEXT,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  rating NUMERIC(2,1) DEFAULT 4.5,
  is_open BOOLEAN DEFAULT true,
  phone TEXT,
  website TEXT,
  image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  open_hours JSONB DEFAULT '{}',
  revenue_trend TEXT DEFAULT '+0%',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.rdm_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT DEFAULT 'cultural',
  location TEXT,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  image_url TEXT,
  scheduled_at TIMESTAMPTZ,
  duration_minutes INTEGER,
  is_active BOOLEAN DEFAULT true,
  organizer_id UUID,
  attendees_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.rdm_routes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT DEFAULT 'turismo',
  waypoints JSONB DEFAULT '[]',
  duration_minutes INTEGER,
  difficulty TEXT DEFAULT 'facil',
  image_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.rdm_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  content TEXT NOT NULL,
  image_url TEXT,
  place_id UUID REFERENCES public.rdm_places(id),
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RLS
ALTER TABLE public.rdm_places ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rdm_businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rdm_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rdm_routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rdm_posts ENABLE ROW LEVEL SECURITY;

-- Public read for all RDM tables
CREATE POLICY "RDM places are public" ON public.rdm_places FOR SELECT USING (true);
CREATE POLICY "RDM businesses are public" ON public.rdm_businesses FOR SELECT USING (true);
CREATE POLICY "RDM events are public" ON public.rdm_events FOR SELECT USING (true);
CREATE POLICY "RDM routes are public" ON public.rdm_routes FOR SELECT USING (true);
CREATE POLICY "RDM posts are public" ON public.rdm_posts FOR SELECT USING (true);

-- Auth insert
CREATE POLICY "Auth users can create places" ON public.rdm_places FOR INSERT WITH CHECK (true);
CREATE POLICY "Auth users can create businesses" ON public.rdm_businesses FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Auth users can create events" ON public.rdm_events FOR INSERT WITH CHECK (auth.uid() = organizer_id);
CREATE POLICY "Auth users can create posts" ON public.rdm_posts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Auth users can create routes" ON public.rdm_routes FOR INSERT WITH CHECK (true);

-- Admins manage
CREATE POLICY "Admins manage places" ON public.rdm_places FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins manage businesses" ON public.rdm_businesses FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins manage events" ON public.rdm_events FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins manage routes" ON public.rdm_routes FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- Seed RDM Places
INSERT INTO public.rdm_places (name, category, description, lat, lng, rating, is_featured, tags) VALUES
('Mina de Acosta', 'historia', 'Mina histórica del siglo XVIII, una de las más importantes de la época colonial. Recorre sus túneles subterráneos.', 20.1385, -98.6718, 4.8, true, ARRAY['mineria','colonial','tour']),
('Museo de Medicina Laboral', 'cultura', 'Conoce la historia médica de los mineros y las condiciones de trabajo en la época de la plata.', 20.1392, -98.6705, 4.5, false, ARRAY['museo','historia','salud']),
('Pastes El Portal', 'gastronomia', 'Los pastes más auténticos de Real del Monte, receta original traída por los mineros cornish.', 20.1400, -98.6695, 4.7, true, ARRAY['pastes','comida','tradicion']),
('Panteón Inglés', 'historia', 'Cementerio histórico donde descansan los mineros ingleses que llegaron en el siglo XIX.', 20.1345, -98.6680, 4.6, true, ARRAY['historia','ingles','cementerio']),
('Mirador de la Cruz', 'aventura', 'Punto panorámico con vista espectacular del pueblo y la sierra. Ideal para fotografía.', 20.1420, -98.6730, 4.9, true, ARRAY['mirador','fotografia','naturaleza']),
('Café La Bruma', 'gastronomia', 'Café artesanal con vista a la niebla de la sierra. Especialidad en café de altura hidalguense.', 20.1395, -98.6700, 4.6, false, ARRAY['cafe','vista','romantico']),
('Hotel Mina Real', 'hospedaje', 'Hotel boutique en edificio colonial restaurado con vista panorámica a la sierra.', 20.1388, -98.6712, 4.5, false, ARRAY['hotel','colonial','confort']),
('Peña del Cuervo', 'aventura', 'Formación rocosa ideal para escalada y senderismo con vistas de 360 grados.', 20.1450, -98.6750, 4.7, false, ARRAY['escalada','senderismo','extremo']),
('Platería del Monte', 'cultura', 'Taller artesanal de plata con técnicas heredadas de la tradición minera real.', 20.1398, -98.6692, 4.4, false, ARRAY['plata','artesania','compras']),
('Centro Cultural Nicolás Zavala', 'cultura', 'Espacio cultural con exposiciones temporales, talleres y eventos artísticos.', 20.1390, -98.6698, 4.3, false, ARRAY['arte','exposiciones','talleres']),
('Tirolesa del Cerro', 'aventura', 'Tirolesa de 200 metros sobre el bosque de oyamel. Adrenalina pura.', 20.1410, -98.6745, 4.8, true, ARRAY['tirolesa','adrenalina','bosque']),
('Pastes Kikos', 'gastronomia', 'Variedad de pastes gourmet y tradicionales con ingredientes locales.', 20.1402, -98.6688, 4.5, false, ARRAY['pastes','gourmet','local']),
('Templo de la Asunción', 'historia', 'Iglesia del siglo XVI con arquitectura virreinal y retablos originales.', 20.1393, -98.6703, 4.6, false, ARRAY['iglesia','virreinal','arquitectura']),
('Bosque de Oyamel', 'aventura', 'Senderos ecológicos entre bosque de oyamel y niebla. Hogar de flora y fauna endémica.', 20.1460, -98.6760, 4.7, true, ARRAY['bosque','ecologia','senderismo']),
('Artesanías Don Lorenzo', 'cultura', 'Micheladas artesanales y artesanías locales en el corazón del pueblo.', 20.1396, -98.6697, 4.3, false, ARRAY['artesanias','micheladas','local']);
