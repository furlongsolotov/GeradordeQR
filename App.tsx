import React, { useState, useRef, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { jsPDF } from 'jspdf';
import { 
  Download, QrCode, Wifi, Link, Mail, FileText, 
  Instagram, Facebook, MessageCircle, Twitter, Youtube, Music2,
  Heart, Share2, Copy, Check, Sun, Moon, Palette, ArrowRight,
  FileImage, FileType, Users
} from 'lucide-react';
import { QRType, QRData, QRCodeSettings } from './types';
import QRControls from './components/QRControls';

// Helper function to generate SVG Data URI with dynamic color
const getSvgDataUri = (type: QRType, color: string): string | undefined => {
  const iconPaths: Record<QRType, string> = {
    [QRType.WHATSAPP]: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',
    [QRType.INSTAGRAM]: '<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>',
    [QRType.FACEBOOK]: '<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>',
    [QRType.TIKTOK]: '<path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>',
    [QRType.TWITTER]: '<path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>',
    [QRType.YOUTUBE]: '<path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>',
    [QRType.WIFI]: '<path d="M12 6c3.2 0 6.15 1.16 8.5 3.1l1.5-1.9A15.35 15.35 0 0 0 12 3.5C7.4 3.5 3.2 5.3 0 8.2l1.9 1.9C4.1 8 7.9 6 12 6zm0 5c2 0 3.8.7 5.3 1.9l1.5-1.9C16.9 9.3 14.6 8.5 12 8.5c-2.9 0-5.6.9-7.7 2.6L5.8 13c1.4-1.2 3.3-2 5.2-2zm0 5c.7 0 1.4.2 2 .6l2.1-2.7C15 13.3 13.5 13 12 13s-3 .3-4.1.9l2.1 2.7c.6-.4 1.3-.6 2-.6z"/>',
    [QRType.EMAIL]: '<path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/>',
    [QRType.URL]: '<path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>',
    [QRType.TEXT]: '<path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>'
  };

  const path = iconPaths[type];
  if (!path) return undefined;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}">
      ${path}
    </svg>
  `;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const App: React.FC = () => {
  // Theme State
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // App State
  const [activeTab, setActiveTab] = useState<QRType>(QRType.WHATSAPP);
  const [qrData, setQrData] = useState<QRData>({
    url: 'https://www.google.com',
    text: '',
    ssid: '',
    password: '',
    encryption: 'WPA',
    email: '',
    subject: '',
    body: '',
    socialUsername: '',
    whatsappPhone: '',
    whatsappMessage: ''
  });
  const [settings, setSettings] = useState<QRCodeSettings>({
    bgColor: '#ffffff',
    fgColor: '#000000',
    size: 256,
    level: 'H',
    includeImage: true 
  });
  
  const [generatedValue, setGeneratedValue] = useState<string>('');
  const [copiedPix, setCopiedPix] = useState(false);
  
  // Download Counter State
  const [downloadCount, setDownloadCount] = useState<number>(1);

  // Initialize Global Counter
  useEffect(() => {
    const fetchGlobalCount = async () => {
      try {
        // Fetch current count from global API without incrementing
        const response = await fetch('https://api.counterapi.dev/v1/reidasartes_qr_gen/downloads');
        if (response.ok) {
          const data = await response.json();
          // Verify we got a number back
          if (data && typeof data.count === 'number') {
            setDownloadCount(data.count);
          }
        }
      } catch (error) {
        console.error("Falha ao carregar contador global:", error);
        // Fallback to local storage if global fails
        const saved = localStorage.getItem('qr_downloads');
        if (saved) setDownloadCount(parseInt(saved));
      }
    };

    fetchGlobalCount();
  }, []);

  const incrementDownloads = async () => {
    // Optimistic UI update
    const newCount = downloadCount + 1;
    setDownloadCount(newCount);
    
    // Save locally just in case
    localStorage.setItem('qr_downloads', newCount.toString());

    try {
      // Increment global counter
      await fetch('https://api.counterapi.dev/v1/reidasartes_qr_gen/downloads/up');
    } catch (error) {
      console.error("Erro ao incrementar contador global");
    }
  };
  
  // Refs
  const qrRef = useRef<HTMLDivElement>(null);
  const hiddenCanvasRef = useRef<HTMLCanvasElement>(null);

  // Initialize Theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Effects
  useEffect(() => {
    // Construct the QR value based on type
    let val = '';
    const cleanPhone = qrData.whatsappPhone.replace(/\D/g, '');
    const cleanUser = qrData.socialUsername.trim().replace('@', '');

    switch (activeTab) {
      case QRType.URL:
        val = qrData.url || 'https://';
        break;
      case QRType.TEXT:
        val = qrData.text;
        break;
      case QRType.WIFI:
        val = `WIFI:T:${qrData.encryption};S:${qrData.ssid};P:${qrData.password};;`;
        break;
      case QRType.EMAIL:
        val = `mailto:${qrData.email}?subject=${encodeURIComponent(qrData.subject)}&body=${encodeURIComponent(qrData.body)}`;
        break;
      case QRType.WHATSAPP:
        // Always prepend 55 to the number
        val = `https://wa.me/55${cleanPhone}${qrData.whatsappMessage ? `?text=${encodeURIComponent(qrData.whatsappMessage)}` : ''}`;
        break;
      case QRType.INSTAGRAM:
        val = `https://instagram.com/${cleanUser}`;
        break;
      case QRType.FACEBOOK:
        val = `https://facebook.com/${cleanUser}`;
        break;
      case QRType.TIKTOK:
        val = `https://tiktok.com/@${cleanUser}`;
        break;
      case QRType.TWITTER:
        val = `https://x.com/${cleanUser}`;
        break;
      case QRType.YOUTUBE:
        val = `https://youtube.com/@${cleanUser}`;
        break;
    }
    setGeneratedValue(val);
  }, [qrData, activeTab]);

  // Download Helpers
  const triggerDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.download = filename;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    incrementDownloads();
  };

  const downloadPNG = () => {
    if (hiddenCanvasRef.current) {
      try {
        const url = hiddenCanvasRef.current.toDataURL('image/png');
        triggerDownload(url, `qrcode-${activeTab.toLowerCase()}-hd.png`);
      } catch (err) {
        alert("Erro ao gerar PNG.");
      }
    }
  };

  const downloadJPG = () => {
    if (hiddenCanvasRef.current) {
      try {
        // High quality JPG
        const url = hiddenCanvasRef.current.toDataURL('image/jpeg', 1.0);
        triggerDownload(url, `qrcode-${activeTab.toLowerCase()}-hd.jpg`);
      } catch (err) {
        alert("Erro ao gerar JPG.");
      }
    }
  };

  const downloadPDF = () => {
    if (hiddenCanvasRef.current) {
      try {
        const doc = new jsPDF();
        const imgData = hiddenCanvasRef.current.toDataURL('image/png');
        // A4 size is 210 x 297 mm. We put the QR centered.
        // 150mm size QR code
        const size = 150;
        const x = (210 - size) / 2;
        const y = (297 - size) / 2;
        
        doc.setFontSize(16);
        doc.text("Seu QR Code", 105, 40, { align: "center" });
        doc.addImage(imgData, 'PNG', x, y, size, size);
        doc.setFontSize(10);
        doc.text("Gerado por QR Gen Infinito", 105, 280, { align: "center" });
        
        doc.save(`qrcode-${activeTab.toLowerCase()}.pdf`);
        incrementDownloads();
      } catch (err) {
        console.error(err);
        alert("Erro ao gerar PDF.");
      }
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'QR Gen Infinito',
          text: 'Crie QR Codes Vitalícios e Grátis para suas redes sociais!',
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      alert('Copie o link da barra de endereço para compartilhar!');
    }
  };

  const copyPix = () => {
    navigator.clipboard.writeText("00061579203");
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2000);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Define tabs configuration
  const tabs = [
    { id: QRType.WHATSAPP, icon: MessageCircle, label: 'WhatsApp', color: 'text-green-500' },
    { id: QRType.INSTAGRAM, icon: Instagram, label: 'Instagram', color: 'text-pink-500' },
    { id: QRType.FACEBOOK, icon: Facebook, label: 'Facebook', color: 'text-blue-500' },
    { id: QRType.TIKTOK, icon: Music2, label: 'TikTok', color: 'text-purple-500' }, 
    { id: QRType.TWITTER, icon: Twitter, label: 'X / Twitter', color: 'text-gray-500 dark:text-gray-200' },
    { id: QRType.YOUTUBE, icon: Youtube, label: 'YouTube', color: 'text-red-500' },
    { id: QRType.URL, icon: Link, label: 'Link', color: 'text-emerald-500 dark:text-emerald-400' },
    { id: QRType.WIFI, icon: Wifi, label: 'Wi-Fi', color: 'text-cyan-500 dark:text-cyan-400' },
    { id: QRType.EMAIL, icon: Mail, label: 'E-mail', color: 'text-amber-500 dark:text-amber-400' },
    { id: QRType.TEXT, icon: FileText, label: 'Texto', color: 'text-slate-500 dark:text-slate-400' },
  ];

  // Determine which image source to use
  const currentLogoSrc = settings.includeImage 
    ? getSvgDataUri(activeTab, settings.fgColor)
    : undefined;

  return (
    <div className="min-h-screen transition-colors duration-300 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans flex flex-col">
      
      {/* Hidden High-Res Rendering Area */}
      <div style={{ display: 'none' }}>
        <QRCodeCanvas
          ref={hiddenCanvasRef}
          value={generatedValue}
          size={2048} // Ultra High Res
          bgColor={settings.bgColor}
          fgColor={settings.fgColor}
          level={settings.level}
          includeMargin={true}
          imageSettings={currentLogoSrc ? {
            src: currentLogoSrc,
            height: 2048 * 0.15,
            width: 2048 * 0.15,
            excavate: true,
            crossOrigin: 'anonymous',
          } : undefined}
        />
      </div>

      <div className="flex-grow p-4 md:p-6 pb-20">
        <div className="max-w-xl mx-auto flex flex-col gap-6">
          
          {/* Header */}
          <div className="flex flex-col items-center relative">
            <button 
              onClick={toggleTheme}
              className="absolute right-0 top-0 p-2 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-emerald-500 transition-all"
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <div className="flex items-center gap-2 mb-1">
              <QrCode className="w-8 h-8 text-emerald-500 dark:text-emerald-400" />
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-cyan-600 dark:from-emerald-400 dark:to-cyan-500">
                QR Gen Infinito
              </h1>
            </div>

            {/* Social Proof Counter */}
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded-full my-2 animate-in fade-in slide-in-from-top-2">
                <Users size={14} className="text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    {downloadCount} {downloadCount === 1 ? 'Pessoa já usou' : 'Pessoas já usaram'} nossos códigos
                </span>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
              Gerador Grátis e <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Vitalício</span>
            </p>
          </div>

          {/* Mobile-First Tabs (Scrollable) */}
          <div className="w-full -mx-4 md:mx-0">
             {/* Scroll Hint */}
             <div className="flex justify-between items-center px-4 mb-2 md:hidden">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Selecione o Tipo</span>
                <span className="text-[10px] font-medium text-emerald-500 animate-pulse flex items-center gap-1">
                   Arraste para o lado <ArrowRight size={12} />
                </span>
             </div>
             
             {/* Tabs Container */}
             <div className="px-4 overflow-x-auto pb-4 custom-scrollbar md:px-0">
                 <div className="flex gap-3 md:flex-wrap md:justify-center min-w-max">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as QRType)}
                        className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl min-w-[80px] transition-all border
                          ${activeTab === tab.id 
                            ? 'bg-white dark:bg-slate-800 border-emerald-500 dark:border-emerald-500/50 shadow-md transform scale-105' 
                            : 'bg-slate-100 dark:bg-slate-800/50 border-transparent text-slate-400 dark:text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800'
                          }`}
                      >
                        <tab.icon className={`w-6 h-6 ${activeTab === tab.id ? tab.color : 'text-slate-400'}`} />
                        <span className={`text-[10px] font-medium ${activeTab === tab.id ? 'text-slate-800 dark:text-slate-200' : ''}`}>
                          {tab.label}
                        </span>
                      </button>
                    ))}
                 </div>
             </div>
          </div>

          {/* Main Card */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-black/20 border border-slate-100 dark:border-slate-700 overflow-hidden">
             {/* Header of Card */}
             <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 flex items-center gap-2">
                <span className={tabs.find(t => t.id === activeTab)?.color}>
                    {React.createElement(tabs.find(t => t.id === activeTab)?.icon || Link, { size: 18 })}
                </span>
                <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                  Dados do {tabs.find(t => t.id === activeTab)?.label}
                </h2>
             </div>

             <div className="p-6">
               <QRControls 
                  type={activeTab} 
                  data={qrData} 
                  setData={setQrData} 
                  settings={settings}
                  setSettings={setSettings}
               />
             </div>
          </div>

          {/* Preview Section - Designed for Mobile */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-black/20 border border-slate-100 dark:border-slate-700 flex flex-col items-center">
              
              <div className="w-full flex justify-between items-center mb-6">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Palette size={16} /> Resultado
                </h3>
                <div className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full font-bold">
                  Nunca Vence
                </div>
              </div>

              <div 
                ref={qrRef} 
                className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 dark:border-none"
                style={{ background: settings.bgColor }}
              >
                <QRCodeCanvas
                  value={generatedValue}
                  size={settings.size}
                  bgColor={settings.bgColor}
                  fgColor={settings.fgColor}
                  level={settings.level}
                  includeMargin={true}
                  imageSettings={currentLogoSrc ? {
                    src: currentLogoSrc,
                    x: undefined,
                    y: undefined,
                    height: settings.size * 0.15,
                    width: settings.size * 0.15,
                    excavate: true,
                    crossOrigin: 'anonymous', 
                  } : undefined}
                />
              </div>

              <div className="mt-8 w-full">
                <p className="text-xs text-center text-slate-400 mb-3 font-semibold uppercase tracking-wider">
                    Opções de Download (Alta Qualidade)
                </p>
                <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={downloadPNG}
                      className="py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-500/20 active:scale-95 transition-all flex flex-col items-center justify-center gap-1"
                    >
                      <FileImage size={20} />
                      <span className="text-xs font-bold">PNG (Imagem)</span>
                    </button>
                    
                    <button 
                      onClick={downloadJPG}
                      className="py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/20 active:scale-95 transition-all flex flex-col items-center justify-center gap-1"
                    >
                      <FileType size={20} />
                      <span className="text-xs font-bold">JPG (Imagem)</span>
                    </button>

                    <button 
                      onClick={downloadPDF}
                      className="col-span-2 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-lg shadow-red-500/20 active:scale-95 transition-all flex flex-col items-center justify-center gap-1"
                    >
                      <FileText size={20} />
                      <span className="text-xs font-bold">PDF (Doc)</span>
                    </button>
                </div>
              </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-10 px-4">
        <div className="max-w-md mx-auto flex flex-col items-center text-center space-y-8">
          
          {/* Donation Section */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl w-full relative overflow-hidden shadow-sm">
            <Heart className="w-6 h-6 text-pink-500 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">Apoie o Projeto</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 px-4">
              Ferramenta 100% gratuita. Se ajudou, considere um Pix de qualquer valor.
            </p>
            
            <div className="flex items-center gap-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2 pl-3 group">
              <span className="text-emerald-600 dark:text-emerald-400 font-mono text-sm flex-grow text-left truncate">
                00061579203
              </span>
              <button 
                onClick={copyPix}
                className={`p-2 px-3 rounded-lg transition-all flex items-center gap-2 text-xs font-bold whitespace-nowrap
                  ${copiedPix ? 'bg-green-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}
                `}
              >
                {copiedPix ? <Check size={14} /> : <Copy size={14} />}
                {copiedPix ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          </div>

          {/* Share Section */}
          <div className="w-full">
             <button 
               onClick={handleShare}
               className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-2xl font-medium transition-colors"
             >
               <Share2 className="w-4 h-4" />
               Compartilhar App
             </button>
          </div>

          {/* Copyright */}
          <div className="text-xs text-slate-400 pt-4 w-full">
            <p className="mb-1">
              Criado com amor por <a href="https://reidasartes.com.br" target="_blank" rel="noopener noreferrer" className="text-emerald-500 hover:underline">reidasartes.com.br</a>
            </p>
            <p>&copy; {new Date().getFullYear()} QR Gen Infinito</p>
          </div>
          
        </div>
      </footer>
    </div>
  );
};

export default App;