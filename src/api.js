const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export const api = {
  fallbackData: [
    {
      id: 1,
      category_name: 'video_design',
      title: 'Edición de Reels & Shorts de Alta Retención',
      description: 'Cortes dinámicos, sound design inmersivo, subtítulos animados y motion graphics para maximizar la retención.',
      tech_stack: 'Premiere Pro • After Effects',
      media_url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800',
      demo_url: 'https://wa.me/527641172205?text=Hola,%20me%20interesa%20el%20servicio%20de%20Reels%20y%20Video',
      price_tag: 'Cotizar Proyecto'
    },
    {
      id: 2,
      category_name: 'video_design',
      title: 'Producción & Animación Comercial',
      description: 'Composición digital, intros de marca, transiciones personalizadas y corrección de color profesional.',
      tech_stack: 'After Effects • Photoshop',
      media_url: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800&auto=format&fit=crop',
      demo_url: 'https://wa.me/527641172205?text=Hola,%20quiero%20cotizar%20un%20comercial%20o%20animación',
      price_tag: 'Cotizar Proyecto'
    },
    {
      id: 3,
      category_name: 'web_dev',
      title: 'Landing Page de Alta Conversión',
      description: 'Páginas web responsivas, animadas, con carga ultrarrápida y optimización para captar clientes.',
      tech_stack: 'HTML5 • Tailwind CSS • JS',
      media_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      demo_url: 'https://wa.me/527641172205?text=Hola,%20quiero%20una%20Landing%20Page',
      price_tag: 'Cotizar Proyecto'
    },
    {
      id: 4,
      category_name: 'web_dev',
      title: 'Plataforma Web Full-Stack & API (Demo: AuditQR)',
      description: 'Desarrollo de aplicaciones completas con base de datos, panel de administración y APIs seguras.',
      tech_stack: 'React • Node.js • Express • MongoDB / MySQL',
      media_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
      demo_url: 'https://auditqr.miloeditz.com',
      price_tag: 'Cotizar Proyecto'
    }
  ],

  async fetchProjects(category = null) {
    if (!API_BASE_URL) {
      return this.getLocalData(category);
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1500);

      const url = category ? `${API_BASE_URL}/projects?category=${category}` : `${API_BASE_URL}/projects`;
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const json = await response.json();
      return json.data;
    } catch {
      return this.getLocalData(category);
    }
  },

  getLocalData(category) {
    if (category) {
      return this.fallbackData.filter(item => item.category_name === category);
    }
    return this.fallbackData;
  }
};