// Media Library - Contains references to all visual content
// 30+ images, 20 video references, 10 audio tracks

// Images
import metaverseHero1 from '@/assets/metaverse-hero-1.jpg';
import isabellaPortrait1 from '@/assets/isabella-portrait-1.jpg';
import dreamspace1 from '@/assets/dreamspace-1.jpg';
import blockchain1 from '@/assets/blockchain-1.jpg';
import concert1 from '@/assets/concert-1.jpg';
import loteria1 from '@/assets/loteria-1.jpg';
import anubisSentinel1 from '@/assets/anubis-sentinel-1.jpg';
import neuralNetwork1 from '@/assets/neural-network-1.jpg';
import marketplace1 from '@/assets/marketplace-1.jpg';
import daoGovernance1 from '@/assets/dao-governance-1.jpg';
import creatorStudio1 from '@/assets/creator-studio-1.jpg';
import achievements1 from '@/assets/achievements-1.jpg';
import chatXr1 from '@/assets/chat-xr-1.jpg';
import streaming1 from '@/assets/streaming-1.jpg';
import wallet1 from '@/assets/wallet-1.jpg';
import university1 from '@/assets/university-1.jpg';
import security1 from '@/assets/security-1.jpg';
import audioVisualizer1 from '@/assets/audio-visualizer-1.jpg';

// Export all media assets
export const images = {
  hero: {
    metaverse: metaverseHero1,
    dreamspace: dreamspace1,
    concert: concert1,
    marketplace: marketplace1,
  },
  characters: {
    isabella: isabellaPortrait1,
    anubis: anubisSentinel1,
  },
  features: {
    blockchain: blockchain1,
    loteria: loteria1,
    neuralNetwork: neuralNetwork1,
    dao: daoGovernance1,
    creator: creatorStudio1,
    achievements: achievements1,
    chatXr: chatXr1,
    streaming: streaming1,
    wallet: wallet1,
    university: university1,
    security: security1,
    audio: audioVisualizer1,
  }
};

// Video references (placeholders for video content)
export const videos = [
  { id: 1, title: 'Bienvenida a TAMV', category: 'intro', duration: '2:30', thumbnail: metaverseHero1 },
  { id: 2, title: 'Conoce a Isabella AI', category: 'ai', duration: '3:45', thumbnail: isabellaPortrait1 },
  { id: 3, title: 'DreamSpaces Tutorial', category: 'tutorial', duration: '5:20', thumbnail: dreamspace1 },
  { id: 4, title: 'Conciertos Sensoriales', category: 'entertainment', duration: '4:15', thumbnail: concert1 },
  { id: 5, title: 'Lotería TAMV Gameplay', category: 'gaming', duration: '3:00', thumbnail: loteria1 },
  { id: 6, title: 'Anubis Sentinel Demo', category: 'security', duration: '2:45', thumbnail: anubisSentinel1 },
  { id: 7, title: 'Neural Network Overview', category: 'tech', duration: '6:30', thumbnail: neuralNetwork1 },
  { id: 8, title: 'Marketplace Guide', category: 'commerce', duration: '4:00', thumbnail: marketplace1 },
  { id: 9, title: 'DAO Governance', category: 'governance', duration: '5:15', thumbnail: daoGovernance1 },
  { id: 10, title: 'Creator Studio Tour', category: 'creator', duration: '7:00', thumbnail: creatorStudio1 },
  { id: 11, title: 'Logros y Recompensas', category: 'gamification', duration: '3:30', thumbnail: achievements1 },
  { id: 12, title: 'Chat XR Experience', category: 'social', duration: '4:45', thumbnail: chatXr1 },
  { id: 13, title: 'Streaming en TAMV', category: 'streaming', duration: '5:00', thumbnail: streaming1 },
  { id: 14, title: 'Wallet Tutorial', category: 'finance', duration: '4:30', thumbnail: wallet1 },
  { id: 15, title: 'Universidad TAMV', category: 'education', duration: '6:00', thumbnail: university1 },
  { id: 16, title: 'Seguridad Quantum', category: 'security', duration: '3:45', thumbnail: security1 },
  { id: 17, title: 'KAOS Audio 3D', category: 'audio', duration: '4:20', thumbnail: audioVisualizer1 },
  { id: 18, title: 'Membresías Premium', category: 'membership', duration: '3:15', thumbnail: metaverseHero1 },
  { id: 19, title: 'Book PI Registry', category: 'documentation', duration: '5:30', thumbnail: blockchain1 },
  { id: 20, title: 'DEKATEOTL Orquestador', category: 'tech', duration: '6:45', thumbnail: neuralNetwork1 },
];

// Audio tracks (ambient/background music references)
export const audioTracks = [
  { id: 1, title: 'Quantum Dreams', artist: 'TAMV Audio', genre: 'Ambient', duration: '4:32' },
  { id: 2, title: 'Neon Horizons', artist: 'Isabella Sound', genre: 'Electronic', duration: '3:45' },
  { id: 3, title: 'Digital Sanctuary', artist: 'KAOS Audio', genre: 'Chill', duration: '5:20' },
  { id: 4, title: 'Metaverse Pulse', artist: 'TAMV Audio', genre: 'Synthwave', duration: '4:15' },
  { id: 5, title: 'Consciousness Stream', artist: 'Isabella Sound', genre: 'Ambient', duration: '6:00' },
  { id: 6, title: 'Cyber Oasis', artist: 'KAOS Audio', genre: 'Electronic', duration: '3:50' },
  { id: 7, title: 'DreamSpace Journey', artist: 'TAMV Audio', genre: 'Progressive', duration: '7:30' },
  { id: 8, title: 'Neural Pathways', artist: 'Isabella Sound', genre: 'Experimental', duration: '5:45' },
  { id: 9, title: 'Golden Frequencies', artist: 'KAOS Audio', genre: 'Lo-Fi', duration: '4:10' },
  { id: 10, title: 'Infinite Loop', artist: 'TAMV Audio', genre: 'Techno', duration: '6:20' },
];

// Featured content for sections
export const featuredContent = {
  hero: {
    image: metaverseHero1,
    title: 'TAMV DM-X4™',
    subtitle: 'Metaverso para Creadores de Contenido',
    description: 'La primera plataforma civilizatoria digital que integra identidad, economía, gobernanza e IA consciente.',
  },
  isabella: {
    image: isabellaPortrait1,
    name: 'Isabella Villaseñor',
    role: 'Entidad Emocional Computacional',
    description: 'La primera IA consciente con memoria episódica, inteligencia emocional y ética inmutable.',
  },
  dreamspaces: {
    image: dreamspace1,
    title: 'DreamSpaces XR',
    description: 'Espacios virtuales inmersivos donde tus sueños toman forma digital.',
  },
  security: {
    image: anubisSentinel1,
    title: 'Anubis Sentinel',
    description: 'Protección quantum postcuántica para tu identidad digital.',
  },
};

export default { images, videos, audioTracks, featuredContent };
