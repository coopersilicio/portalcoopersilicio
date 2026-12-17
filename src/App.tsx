import { useCallback, useEffect, useMemo, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import {
  DEFAULT_OFFICIAL_MATERIALS,
  PAGE_SEO_META,
} from './data/portalContent';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ContatoPage, DescadastroPage, LgpdPage } from './pages/ContactAndLgpdPages';
import { HomePage } from './pages/HomePage';
import {
  EconscienciaReparaCafePage,
  EducacaoAmbientalPage,
  GestaoEsgPage,
  ProjetosSociaisPage,
  QuemSomosPage,
  ReciclagemPage,
  SolucoesAmbientaisPage,
} from './pages/InstitutionalPages';
import {
  BlogPage,
  MaterialLandingPage,
  MateriaisPage,
} from './pages/MaterialsAndBlogPages';
import {
  fetchOfficialMaterials,
  fetchPublishedBlogPosts,
} from './services/leadService';
import { BlogPostRecord, OfficialMaterialSpec, RoutePath } from './types';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [materialOverrides, setMaterialOverrides] = useState<
    Record<string, Partial<OfficialMaterialSpec>>
  >({});
  const [blogPosts, setBlogPosts] = useState<BlogPostRecord[]>([]);
  const [loadingBlog, setLoadingBlog] = useState(true);

  const loadPublicContent = useCallback(async () => {
    setLoadingBlog(true);
    try {
      const [matData, postsData] = await Promise.all([
        fetchOfficialMaterials(),
        fetchPublishedBlogPosts(),
      ]);
      setMaterialOverrides(matData);
      setBlogPosts(postsData);
    } finally {
      setLoadingBlog(false);
    }
  }, []);

  useEffect(() => {
    void loadPublicContent();
  }, [loadPublicContent]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const materials = useMemo<OfficialMaterialSpec[]>(() => {
    return DEFAULT_OFFICIAL_MATERIALS.map((base) => {
      const override = materialOverrides[base.slug];
      if (!override) return base;
      return {
        ...base,
        title: override.title ?? base.title,
        subtitle: override.subtitle ?? base.subtitle,
        summary: override.summary ?? base.summary,
        status: override.status ?? base.status,
        officialUrl: override.officialUrl ?? base.officialUrl,
      };
    });
  }, [materialOverrides]);

  useEffect(() => {
    const materialMatch = currentPath.startsWith('/materiais/')
      ? materials.find((m) => `/materiais/${m.slug}` === currentPath)
      : undefined;

    const seo = materialMatch
      ? {
          title: `${materialMatch.title} — Coopersilício`,
          description: materialMatch.summary,
        }
      : PAGE_SEO_META[currentPath] ?? PAGE_SEO_META['/'];

    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [currentPath, materials]);

  const navigate = useCallback((path: RoutePath) => {
    const normalized = normalizePath(path);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    if (currentPath.startsWith('/materiais/')) {
      const slug = currentPath.replace('/materiais/', '');
      const matched = materials.find((m) => m.slug === slug);
      if (matched) {
        return <MaterialLandingPage material={matched} onNavigate={navigate} />;
      }
      return <MateriaisPage materials={materials} onNavigate={navigate} />;
    }

    switch (currentPath) {
      case '/':
        return <HomePage materials={materials} onNavigate={navigate} />;
      case '/quem-somos':
        return <QuemSomosPage onNavigate={navigate} />;
      case '/solucoes-ambientais':
        return <SolucoesAmbientaisPage onNavigate={navigate} />;
      case '/reciclagem-eletroeletronicos':
        return <ReciclagemPage onNavigate={navigate} />;
      case '/gestao-esg':
        return <GestaoEsgPage onNavigate={navigate} />;
      case '/educacao-ambiental':
        return <EducacaoAmbientalPage onNavigate={navigate} />;
      case '/econsciencia-repara-cafe':
        return <EconscienciaReparaCafePage onNavigate={navigate} />;
      case '/projetos-sociais':
        return <ProjetosSociaisPage onNavigate={navigate} />;
      case '/blog':
        return (
          <BlogPage posts={blogPosts} loading={loadingBlog} onNavigate={navigate} />
        );
      case '/materiais':
        return <MateriaisPage materials={materials} onNavigate={navigate} />;
      case '/contato':
        return <ContatoPage onNavigate={navigate} />;
      case '/lgpd':
        return <LgpdPage onNavigate={navigate} />;
      case '/descadastro':
        return <DescadastroPage onNavigate={navigate} />;
      case '/painel':
        return (
          <AdminDashboardPage
            materials={materials}
            onRefreshPublicContent={loadPublicContent}
          />
        );
      default:
        return <HomePage materials={materials} onNavigate={navigate} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Header currentPath={currentPath} onNavigate={navigate} />
        <div className="flex-1">{renderPage()}</div>
        <Footer onNavigate={navigate} />
        {currentPath !== '/painel' && (
          <WhatsAppFloatingButton currentPath={currentPath} />
        )}
      </div>
    </ErrorBoundary>
  );
}
