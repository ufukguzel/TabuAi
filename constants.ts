import { TabooCard, GameSettings } from './types';

export const DEFAULT_SETTINGS: GameSettings = {
  roundDuration: 60,
  passLimit: 3,
  targetScore: 20,
  theme: 'Genel İş Dünyası',
};

// Fallback cards in case API fails or key is missing
export const FALLBACK_CARDS: TabooCard[] = [
  {
    word: "Toplantı",
    forbidden: ["Oda", "Görüşme", "Zoom", "Yönetici", "Saat"]
  },
  {
    word: "Maaş",
    forbidden: ["Para", "Aybaşı", "Yatmak", "Banka", "Zam"]
  },
  {
    word: "E-posta",
    forbidden: ["Mail", "Göndermek", "Outlook", "Yazmak", "İletişim"]
  },
  {
    word: "Kahve Molası",
    forbidden: ["İçmek", "Dinlenmek", "Sigara", "Kafein", "Makine"]
  },
  {
    word: "Deadline",
    forbidden: ["Son", "Tarih", "Teslim", "Proje", "Zaman"]
  },
  {
    word: "Stajyer",
    forbidden: ["Öğrenci", "Yeni", "Tecrübesiz", "Fotokopi", "Üniversite"]
  },
  {
    word: "Sunum",
    forbidden: ["PowerPoint", "Slayt", "Anlatmak", "Projeksiyon", "Hazırlamak"]
  },
  {
    word: "Prim",
    forbidden: ["Bonus", "Satış", "Ekstra", "Para", "Hedef"]
  },
  {
    word: "Ofis",
    forbidden: ["Çalışmak", "Plaza", "Masa", "Bilgisayar", "İş yeri"]
  },
  {
    word: "Terfi",
    forbidden: ["Yükselmek", "Rütbe", "Müdür", "Pozisyon", "Kariyer"]
  }
];