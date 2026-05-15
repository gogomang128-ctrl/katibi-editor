import { useState, useCallback, useRef, useEffect } from 'react';
import { Page, DocumentSettings, SiteSettings } from './types';
import { PAPER_SIZES, BORDER_STYLES } from './constants';
import Toolbar from './components/Toolbar';
import PageTabs from './components/PageTabs';
import PageEditor from './components/PageEditor';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

const defaultSettings: DocumentSettings = {
  paperType: 'white',
  paperSize: 'a4',
  borderStyle: 'none',
  fontFamily: "'Cairo', sans-serif",
  fontSize: 16,
  lineHeight: 1.8,
};

const defaultSiteSettings: SiteSettings = {
  siteName: 'كاتبي',
  siteSubtitle: 'محرر النصوص العربي',
  logoUrl: '',
  primaryColor: '#6366f1',
  uiFontSize: 'medium',
  features: [
    { id: '1', name: 'تصدير PDF', description: 'تحميل المستند كملف PDF', icon: '📄', enabled: true },
    { id: '2', name: 'تعدد الصفحات', description: 'إنشاء عدة صفحات في المستند', icon: '📑', enabled: true },
    { id: '3', name: 'خطوط عربية', description: 'مجموعة متنوعة من الخطوط العربية', icon: '✍️', enabled: true },
  ],
  announcement: '',
  showAnnouncement: false,
};

const PAPER_COLORS: Record<string, { bg: string; color: string }> = {
  white: { bg: '#ffffff', color: '#1a1a1a' },
  cream: { bg: '#f5f0e1', color: '#2c1810' },
  aged: { bg: '#e8d5b7', color: '#3d2b1f' },
  yellow: { bg: '#fffde0', color: '#1a1a1a' },
  'light-blue': { bg: '#f0f7ff', color: '#1a1a1a' },
  'light-green': { bg: '#f0fff4', color: '#1a1a1a' },
  rose: { bg: '#fff5f5', color: '#1a1a1a' },
  lavender: { bg: '#f5f0ff', color: '#1a1a1a' },
};

const BORDER_INLINE_STYLES: Record<string, string> = {
  none: '',
  simple: 'border: 2px solid #333;',
  double: 'border: 4px double #333;',
  dashed: 'border: 2px dashed #666;',
  dotted: 'border: 2px dotted #666;',
  ornate: 'border: 3px solid #8B7355; box-shadow: inset 0 0 0 1px #8B7355, inset 0 0 0 4px transparent, inset 0 0 0 5px #8B7355;',
  elegant: 'border: 1px solid #c9a96e; box-shadow: inset 0 0 0 3px transparent, inset 0 0 0 4px #c9a96e, 0 0 0 1px #c9a96e;',
  arabic: 'border: 3px solid #6b4423;',
  golden: 'border: 3px solid #d4a574; box-shadow: inset 0 0 0 1px #d4a574, inset 0 0 0 5px transparent, inset 0 0 0 6px #b8860b, 0 0 8px rgba(184, 134, 11, 0.3);',
  shadow: 'border: 1px solid #ddd; box-shadow: 0 4px 20px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.1);',
};

const UI_FONT_SIZES = {
  small: '12px',
  medium: '14px',
  large: '16px',
};

export default function App() {
  const [pages, setPages] = useState<Page[]>([
    { id: generateId(), title: 'صفحة ١', content: '' }
  ]);
  const [activePageId, setActivePageId] = useState(pages[0].id);
  const [settings, setSettings] = useState<DocumentSettings>(defaultSettings);
  const [isExporting, setIsExporting] = useState(false);
  const printAreaRef = useRef<HTMLDivElement>(null);

  // Admin state
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(defaultSiteSettings);

  // Load settings from localStorage
  useEffect(() => {
    const savedSiteSettings = localStorage.getItem('siteSettings');
    if (savedSiteSettings) {
      try {
        setSiteSettings(JSON.parse(savedSiteSettings));
      } catch (e) {
        console.error('Error loading site settings:', e);
      }
    }
    const adminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    setIsAdmin(adminLoggedIn);
  }, []);

  // Update document title
  useEffect(() => {
    document.title = `${siteSettings.siteName} - ${siteSettings.siteSubtitle}`;
  }, [siteSettings.siteName, siteSettings.siteSubtitle]);

  const activePage = pages.find(p => p.id === activePageId) || pages[0];

  const handleContentChange = useCallback((content: string) => {
    setPages(prev => prev.map(p =>
      p.id === activePageId ? { ...p, content } : p
    ));
  }, [activePageId]);

  const handleSettingsChange = useCallback((partial: Partial<DocumentSettings>) => {
    setSettings(prev => ({ ...prev, ...partial }));
  }, []);

  const handleSiteSettingsUpdate = useCallback((newSettings: SiteSettings) => {
    setSiteSettings(newSettings);
    localStorage.setItem('siteSettings', JSON.stringify(newSettings));
  }, []);

  const handleAdminLogin = useCallback(() => {
    setIsAdmin(true);
    setShowAdminLogin(false);
    setShowAdminPanel(true);
  }, []);

  const handleAdminLogout = useCallback(() => {
    setIsAdmin(false);
    localStorage.removeItem('adminLoggedIn');
    setShowAdminPanel(false);
  }, []);

  const addPage = useCallback(() => {
    const newPage: Page = {
      id: generateId(),
      title: `صفحة ${pages.length + 1}`,
      content: '',
    };
    setPages(prev => [...prev, newPage]);
    setActivePageId(newPage.id);
  }, [pages.length]);

  const deletePage = useCallback((id: string) => {
    setPages(prev => {
      const filtered = prev.filter(p => p.id !== id);
      if (activePageId === id && filtered.length > 0) {
        setActivePageId(filtered[0].id);
      }
      return filtered;
    });
  }, [activePageId]);

  const renamePage = useCallback((id: string, newTitle: string) => {
    setPages(prev => prev.map(p =>
      p.id === id ? { ...p, title: newTitle } : p
    ));
  }, []);

  const exportPDF = useCallback(async () => {
    setIsExporting(true);
    try {
      const { default: jsPDF } = await import('jspdf');
      const { default: html2canvas } = await import('html2canvas');
      const paperSize = PAPER_SIZES.find(p => p.id === settings.paperSize) || PAPER_SIZES[0];
      const paperColors = PAPER_COLORS[settings.paperType] || PAPER_COLORS.white;
      const borderStyle = BORDER_INLINE_STYLES[settings.borderStyle] || '';

      const pdfW = paperSize.width;
      const pdfH = paperSize.height;

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [pdfW, pdfH] });

      const renderScale = 2;
      const pxPerMm = 3.78;
      const pxWidth = pdfW * pxPerMm;
      const pxHeight = pdfH * pxPerMm;

      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: fixed; top: 0; left: 0; right: 0; bottom: 0;
        background: #0f0a2e; z-index: 99998;
        display: flex; align-items: center; justify-content: center;
        color: #a5b4fc; font-family: 'Cairo', sans-serif; font-size: 18px;
      `;
      overlay.innerHTML = '<div style="text-align:center;"><div style="margin-bottom:12px; font-size:32px;">📄</div>جاري تجهيز ملف PDF...<br/><span style="font-size:12px; opacity:0.7;">يرجى الانتظار</span></div>';
      document.body.appendChild(overlay);

      await document.fonts.ready;
      await new Promise(r => setTimeout(r, 100));

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i];

        const pageWrapper = document.createElement('div');
        pageWrapper.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: ${pxWidth}px;
          height: ${pxHeight}px;
          background-color: ${paperColors.bg};
          z-index: 99999;
          overflow: hidden;
          box-sizing: border-box;
          ${borderStyle}
        `;

        const contentDiv = document.createElement('div');
        contentDiv.style.cssText = `
          width: 100%;
          height: 100%;
          padding: 50px 60px;
          box-sizing: border-box;
          color: ${paperColors.color};
          font-family: ${settings.fontFamily};
          font-size: ${settings.fontSize}px;
          line-height: ${settings.lineHeight};
          direction: rtl;
          text-align: right;
          white-space: pre-wrap;
          word-wrap: break-word;
          overflow: hidden;
        `;

        contentDiv.innerHTML = page.content || `<p style="color:#bbb; font-size:14px;">صفحة فارغة</p>`;

        pageWrapper.appendChild(contentDiv);
        document.body.appendChild(pageWrapper);

        await new Promise(r => setTimeout(r, 500));
        pageWrapper.getBoundingClientRect();

        const canvas = await html2canvas(pageWrapper, {
          scale: renderScale,
          useCORS: true,
          allowTaint: true,
          backgroundColor: paperColors.bg,
          logging: false,
          width: pxWidth,
          height: pxHeight,
          windowWidth: pxWidth,
          windowHeight: pxHeight,
        });

        document.body.removeChild(pageWrapper);

        const imgData = canvas.toDataURL('image/jpeg', 0.98);

        if (i > 0) {
          pdf.addPage([pdfW, pdfH], 'portrait');
        }

        pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH);
      }

      document.body.removeChild(overlay);
      pdf.save(`${siteSettings.siteName}-مستند.pdf`);
    } catch (error) {
      console.error('PDF export error:', error);
      const overlay = document.querySelector('[style*="z-index: 99998"]');
      if (overlay) overlay.remove();
      alert('حدث خطأ أثناء التصدير. حاول مرة أخرى.');
    } finally {
      setIsExporting(false);
    }
  }, [pages, settings, siteSettings.siteName]);

  const exportHTML = useCallback(() => {
    const paperColors = PAPER_COLORS[settings.paperType] || PAPER_COLORS.white;
    const borderStyle = BORDER_INLINE_STYLES[settings.borderStyle] || '';

    let pagesContent = '';
    pages.forEach((page) => {
      pagesContent += `
        <div style="background:${paperColors.bg}; color:${paperColors.color}; padding:50px; margin:20px auto; max-width:800px; border-radius:4px; font-family:${settings.fontFamily}; font-size:${settings.fontSize}px; line-height:${settings.lineHeight}; direction:rtl; text-align:right; ${borderStyle}">
          <h3 style="color:#666; font-size:12px; margin-bottom:20px; padding-bottom:10px; border-bottom:1px solid #eee;">${page.title}</h3>
          <div>${page.content}</div>
        </div>
      `;
    });

    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${siteSettings.siteName} - مستند</title>
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@400;600;700&family=Tajawal:wght@400;500;700&family=Noto+Naskh+Arabic:wght@400;600;700&family=Scheherazade+New:wght@400;700&family=Lateef:wght@400;700&family=Reem+Kufi:wght@400;600;700&family=El+Messiri:wght@400;600;700&family=Aref+Ruqaa:wght@400;700&family=Mada:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    body { background: #f5f5f5; margin: 0; padding: 20px; font-family: 'Cairo', sans-serif; }
    @media print { body { background: white; padding: 0; } div { box-shadow: none !important; margin: 0 !important; } }
  </style>
</head>
<body>
  ${pagesContent}
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${siteSettings.siteName}-مستند.html`;
    a.click();
    URL.revokeObjectURL(url);
  }, [pages, settings, siteSettings.siteName]);

  const uiFontSize = UI_FONT_SIZES[siteSettings.uiFontSize];

  return (
    <div 
      className="h-screen flex flex-col bg-[#0f0a2e] overflow-hidden"
      style={{ fontSize: uiFontSize }}
    >
      {/* Announcement Banner */}
      {siteSettings.showAnnouncement && siteSettings.announcement && (
        <div 
          className="py-2 px-4 text-center text-white text-sm"
          style={{ backgroundColor: siteSettings.primaryColor }}
        >
          📢 {siteSettings.announcement}
        </div>
      )}

      {/* Header */}
      <header className="bg-gradient-to-l from-[#1a1744] to-[#231e5e] px-4 py-2 flex items-center justify-between no-print border-b border-indigo-800/30">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div 
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg overflow-hidden"
              style={{ 
                background: siteSettings.logoUrl ? 'transparent' : `linear-gradient(135deg, ${siteSettings.primaryColor}, ${siteSettings.primaryColor}cc)`,
                boxShadow: `0 4px 15px ${siteSettings.primaryColor}40`
              }}
            >
              {siteSettings.logoUrl ? (
                <img src={siteSettings.logoUrl} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                  <path d="m15 5 4 4"/>
                </svg>
              )}
            </div>
            <div>
              <h1 
                className="text-lg font-bold leading-tight"
                style={{ 
                  fontFamily: "'Aref Ruqaa', serif",
                  background: `linear-gradient(to left, ${siteSettings.primaryColor}, ${siteSettings.primaryColor}aa)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {siteSettings.siteName}
              </h1>
              <p className="text-[9px] opacity-60 -mt-0.5" style={{ color: siteSettings.primaryColor }}>
                {siteSettings.siteSubtitle}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Features Display */}
          <div className="hidden md:flex items-center gap-2">
            {siteSettings.features.filter(f => f.enabled).slice(0, 3).map(feature => (
              <span 
                key={feature.id}
                className="text-xs px-2 py-1 rounded-full bg-white/5 text-slate-400"
                title={feature.description}
              >
                {feature.icon} {feature.name}
              </span>
            ))}
          </div>

          {isExporting && (
            <div className="flex items-center gap-2 text-xs animate-pulse" style={{ color: siteSettings.primaryColor }}>
              <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              جاري التصدير...
            </div>
          )}

          <div className="text-[10px] text-slate-500">
            {pages.length} {pages.length === 1 ? 'صفحة' : 'صفحات'}
          </div>

          {/* Admin Button */}
          <button
            onClick={() => isAdmin ? setShowAdminPanel(true) : setShowAdminLogin(true)}
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
              isAdmin 
                ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30' 
                : 'bg-slate-700/30 text-slate-500 hover:bg-slate-700/50 hover:text-slate-300'
            }`}
            title={isAdmin ? 'لوحة التحكم' : 'دخول الأدمن'}
          >
            {isAdmin ? '⚙️' : '🔐'}
          </button>
        </div>
      </header>

      {/* Toolbar */}
      <Toolbar
        settings={settings}
        onSettingsChange={handleSettingsChange}
        onExportPDF={exportPDF}
        onExportHTML={exportHTML}
      />

      {/* Page Tabs */}
      <PageTabs
        pages={pages}
        activePageId={activePageId}
        onSelectPage={setActivePageId}
        onAddPage={addPage}
        onDeletePage={deletePage}
        onRenamePage={renamePage}
      />

      {/* Editor Area */}
      <div className="flex-1 overflow-y-auto bg-[#0d0825]" style={{ backgroundImage: `radial-gradient(circle at 50% 0%, ${siteSettings.primaryColor}10 0%, transparent 50%)` }}>
        <div ref={printAreaRef}>
          <PageEditor
            key={activePageId}
            page={activePage}
            settings={settings}
            onContentChange={handleContentChange}
          />
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-[#13102e] border-t border-indigo-900/30 px-4 py-1 flex items-center justify-between text-[10px] text-slate-500 no-print">
        <div className="flex items-center gap-4">
          <span>الصفحة: {pages.findIndex(p => p.id === activePageId) + 1} من {pages.length}</span>
          <span>الخط: {settings.fontSize}px</span>
          <span>الحجم: {PAPER_SIZES.find(p => p.id === settings.paperSize)?.name}</span>
          <span>الإطار: {BORDER_STYLES.find(b => b.id === settings.borderStyle)?.name}</span>
          <span>الكلمات: {(activePage.content.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean)).length}</span>
        </div>
        <div className="flex items-center gap-2">
          {isAdmin && <span className="text-amber-500/60">👑 وضع الأدمن</span>}
          <span style={{ color: `${siteSettings.primaryColor}60` }}>{siteSettings.siteName} v1.0</span>
        </div>
      </div>

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <AdminLogin
          onLogin={handleAdminLogin}
          onClose={() => setShowAdminLogin(false)}
        />
      )}

      {/* Admin Panel Modal */}
      {showAdminPanel && isAdmin && (
        <AdminPanel
          siteSettings={siteSettings}
          onUpdateSettings={handleSiteSettingsUpdate}
          onClose={() => setShowAdminPanel(false)}
          onLogout={handleAdminLogout}
        />
      )}
    </div>
  );
}
