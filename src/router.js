import { api } from './api.js';

export const router = {
  currentView: 'home',

  routes: {
    'home': 'home',
    'video': 'video_design',
    'web': 'web_dev'
  },

  async navigate(view) {
    this.currentView = view;

    const targetPath = view === 'home' ? '/' : `/${view}`;
    if (window.location.pathname !== targetPath) {
      history.pushState(null, '', targetPath);
    }

    const container = document.getElementById('app-content');
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
      if (btn.dataset.view === view) {
        btn.classList.add('bg-slate-100/10', 'text-white', 'border', 'border-slate-300/40', 'shadow-[0_0_12px_rgba(255,255,255,0.15)]');
        btn.classList.remove('text-slate-400');
      } else {
        btn.classList.remove('bg-slate-100/10', 'text-white', 'border', 'border-slate-300/40', 'shadow-[0_0_12px_rgba(255,255,255,0.15)]');
        btn.classList.add('text-slate-400');
      }
    });

    if (view === 'home') {
      container.innerHTML = this.renderHome();
    } else {
      container.innerHTML = `
        <div class="flex flex-col items-center justify-center py-20 text-slate-400 space-y-3">
          <div class="w-8 h-8 border-2 border-slate-200 border-t-transparent rounded-full animate-spin"></div>
          <p class="text-sm">Cargando proyectos...</p>
        </div>
      `;
      const apiCategory = this.routes[view] || view;
      const projects = await api.fetchProjects(apiCategory);
      container.innerHTML = this.renderCatalog(apiCategory, projects);
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderHome() {
    return `
      <div class="max-w-md mx-auto space-y-6 my-4 view-enter">
        <header class="text-center space-y-3">
          <div class="relative inline-block group cursor-pointer">
            <div class="w-28 h-28 rounded-full bg-gradient-to-tr from-slate-300 via-purple-500 to-slate-100 p-[2px] shadow-2xl shadow-[#7c22e8]/40 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2">
              <div class="w-full h-full bg-[#0d0a17] rounded-full flex items-center justify-center overflow-hidden p-2">
                <img src="/assets/Logo.png" alt="MiloEditz" class="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]" onerror="this.src='https://ui-avatars.com/api/?name=Milo+Editz&background=18181b&color=cbd5e1&bold=true'">
              </div>
            </div>
            <span class="absolute bottom-1 right-2 flex h-4 w-4">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-[#08060e]" title="Disponible para proyectos"></span>
            </span>
          </div>

          <div class="space-y-1">
            <h1 class="text-3xl font-black tracking-widest silver-text">MILOEDITZ</h1>
            <p class="text-xs sm:text-sm font-extrabold chrome-purple-text uppercase tracking-wider">
              Video Editor & Full-Stack Developer
            </p>
          </div>

          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed px-2 text-balance">
            Creación audiovisual de alto impacto y plataformas web personalizadas diseñadas para vender.
          </p>
        </header>

        <section class="space-y-3.5 pt-2">
          <button onclick="router.navigate('video')" class="w-full group relative overflow-hidden flex items-center justify-between p-4 rounded-2xl milo-card backdrop-blur-xl hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.98]">
            <div class="shine-overlay"></div>
            <div class="flex items-center space-x-3.5 relative z-10">
              <div class="p-2.5 rounded-xl bg-purple-500/10 text-purple-300 border border-purple-400/30 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 group-hover:rotate-6 shadow-[0_0_12px_rgba(168,85,247,0.3)]">
                <i data-lucide="clapperboard" class="w-5 h-5"></i>
              </div>
              <div class="text-left">
                <span class="block text-sm font-bold text-slate-100 group-hover:text-white transition-colors">Servicios de Edición & Video</span>
                <span class="block text-xs text-slate-400">Reels dinámicos, postproducción y VFX</span>
              </div>
            </div>
            <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all relative z-10"></i>
          </button>

          <button onclick="router.navigate('web')" class="w-full group relative overflow-hidden flex items-center justify-between p-4 rounded-2xl milo-card backdrop-blur-xl hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.98]">
            <div class="shine-overlay"></div>
            <div class="flex items-center space-x-3.5 relative z-10">
              <div class="p-2.5 rounded-xl bg-slate-100/10 text-slate-200 border border-slate-300/30 group-hover:bg-slate-200 group-hover:text-neutral-950 transition-all duration-300 group-hover:rotate-6 shadow-[0_0_12px_rgba(255,255,255,0.2)]">
                <i data-lucide="code-2" class="w-5 h-5"></i>
              </div>
              <div class="text-left">
                <span class="block text-sm font-bold text-slate-100 group-hover:text-white transition-colors">Servicios de Desarrollo Web</span>
                <span class="block text-xs text-slate-400">Landing pages, SPAs y APIs Full-Stack</span>
              </div>
            </div>
            <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all relative z-10"></i>
          </button>

          <a href="https://drive.google.com/drive/folders/1WCs5Ax0PpKWDLyT5sFqRM6nAFNQ2uWtE?usp=drive_link" 
             target="_blank" 
             rel="noopener noreferrer"
             class="w-full group relative overflow-hidden flex items-center justify-between p-4 rounded-2xl milo-card backdrop-blur-xl hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.98]">
            <div class="shine-overlay"></div>
            <div class="flex items-center space-x-3.5 relative z-10">
              <div class="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-300 border border-indigo-400/30 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 group-hover:rotate-6 shadow-[0_0_12px_rgba(99,102,241,0.3)]">
                <i data-lucide="folder-git-2" class="w-5 h-5"></i>
              </div>
              <div class="text-left">
                <span class="block text-sm font-bold text-slate-100 group-hover:text-white transition-colors">Portafolio Completo en Drive</span>
                <span class="block text-xs text-slate-400">Ver clips en alta calidad, showreel y archivos</span>
              </div>
            </div>
            <i data-lucide="arrow-up-right" class="w-4 h-4 text-indigo-400 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 relative z-10"></i>
          </a>

          <a href="https://wa.me/527641172205?text=Hola%20Emilio,%20vi%20tu%20perfil%20de%20MiloEditz%20y%20me%20gustaría%20cotizar%20un%20proyecto" 
             target="_blank" 
             rel="noopener noreferrer"
             class="w-full group relative overflow-hidden flex items-center justify-between p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 backdrop-blur-xl hover:border-emerald-400/70 hover:bg-emerald-900/30 hover:shadow-xl hover:shadow-emerald-500/15 hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.98] transition-all duration-300">
            <div class="shine-overlay"></div>
            <div class="flex items-center space-x-3.5 relative z-10">
              <div class="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300 group-hover:rotate-6">
                <i data-lucide="message-circle" class="w-5 h-5"></i>
              </div>
              <div class="text-left">
                <span class="block text-sm font-bold text-white group-hover:text-emerald-200 transition-colors">WhatsApp / Cotización Directa</span>
                <span class="block text-xs text-emerald-300/70">Hablemos sobre tu próximo proyecto</span>
              </div>
            </div>
            <i data-lucide="arrow-up-right" class="w-4 h-4 text-emerald-400/70 group-hover:text-emerald-300 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 relative z-10"></i>
          </a>
        </section>
      </div>
    `;
  },

  renderCatalog(category, projects) {
    const isVideo = category === 'video_design';
    const title = isVideo ? 'Edición de Video & Motion Graphics' : 'Desarrollo Web & Software';
    const subtitle = isVideo 
      ? 'Edición dinámica de alto ritmo, retención y efectos visuales adaptados a tu marca.' 
      : 'Desarrollo full-stack moderno, interfaces fluidas y conexiones a bases de datos relacionales.';

    const driveLink = 'https://drive.google.com/drive/folders/1WCs5Ax0PpKWDLyT5sFqRM6nAFNQ2uWtE?usp=drive_link';
    const auditQrLink = 'https://auditqr.miloeditz.com';

    const secondaryActionBtn = isVideo
      ? `<a href="${driveLink}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl silver-badge hover:bg-white/20 text-xs font-bold transition-all">
           <i data-lucide="folder" class="w-4 h-4 text-purple-400"></i> Ver en Drive
         </a>`
      : `<a href="${auditQrLink}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl silver-badge hover:bg-white/20 text-xs font-bold transition-all">
           <i data-lucide="qr-code" class="w-4 h-4 text-purple-400"></i> Ver AuditQR
         </a>`;

    const cardsHtml = projects.map(p => `
      <div class="group relative overflow-hidden rounded-2xl milo-card backdrop-blur-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
        <div class="shine-overlay"></div>
        ${p.media_url ? `
          <div class="h-48 w-full overflow-hidden bg-[#08060e] relative">
            <img src="${p.media_url}" 
                 alt="${p.title}" 
                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" 
                 loading="lazy"
                 onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800';">
            <div class="absolute inset-0 bg-gradient-to-t from-[#0d0a17] via-[#0d0a17]/40 to-transparent"></div>
          </div>
        ` : ''}
        <div class="p-5 flex-1 flex flex-col justify-between space-y-4 relative z-10">
          <div>
            <span class="inline-block text-[11px] font-bold silver-badge px-3 py-1 rounded-full mb-3">
              ${p.tech_stack}
            </span>
            <h3 class="text-lg font-bold text-white mb-1.5 group-hover:text-slate-100 transition-colors">${p.title}</h3>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${p.description}</p>
          </div>
          <div class="pt-3 border-t border-slate-700/40 flex items-center justify-between">
            <span class="text-xs font-bold text-slate-200 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">${p.price_tag || 'Consultar precio'}</span>
            <a href="${p.demo_url || (isVideo ? driveLink : auditQrLink)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-bold text-purple-300 hover:text-white transition-colors">
              Cotizar / Ver demo <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </div>
      </div>
    `).join('');

    return `
      <div class="space-y-6 view-enter">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
          <div>
            <button onclick="router.navigate('home')" class="text-xs text-slate-400 hover:text-white flex items-center gap-1 mb-2 transition-colors">
              <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Volver al Hub
            </button>
            <h2 class="text-2xl font-black text-white tracking-wide">${title}</h2>
            <p class="text-xs sm:text-sm text-slate-300 mt-1">${subtitle}</p>
          </div>

          <div class="flex items-center gap-2">
            ${secondaryActionBtn}
            <a href="https://wa.me/527641172205?text=Hola,%20me%20gustaría%20cotizar%20un%20servicio%20de%20${encodeURIComponent(title)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition-all hover:scale-105 active:scale-95">
              <i data-lucide="sparkles" class="w-4 h-4"></i> Cotizar
            </a>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          ${cardsHtml}
        </div>
      </div>
    `;
  }
};