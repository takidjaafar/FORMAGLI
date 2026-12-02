import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  ArrowRight,
  Check,
  Clock,
  Layers,
  Lock,
  LogOut,
  MessageSquareQuote,
  Plus,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  Truck,
  UserPlus,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import {
  addAdminMember,
  AdminAccessResult,
  checkUserAdminAccess,
  deleteAdminMember,
  saveSiteConfig,
  subscribeToAdminMembers,
  updateAdminMember,
} from '../services/siteConfigService';
import {
  AdminMember,
  AdminRole,
  Language,
  MenuItem,
  OWNER_EMAIL,
  Review,
  SITE_CONFIG_LIMITS,
  SiteConfig,
} from '../types/menu';
import {
  emailToAdminId,
  getDefaultSiteConfig,
  validateAdminInviteEmail,
} from '../utils/siteConfigLogic';

interface AdminDashboardProps {
  lang: Language;
  siteConfig: SiteConfig;
  onExitAdmin: () => void;
}

type AdminTab = 'general' | 'menu' | 'combos' | 'delivery' | 'admins';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  siteConfig,
  onExitAdmin,
}) => {
  const isAr = lang === 'ar';
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [access, setAccess] = useState<AdminAccessResult>({
    isAuthorized: false,
    isOwner: false,
    role: null,
    member: null,
  });
  const [authError, setAuthError] = useState<string>('');

  const [activeTab, setActiveTab] = useState<AdminTab>('general');
  const [draft, setDraft] = useState<SiteConfig>(() => siteConfig);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [confirmReset, setConfirmReset] = useState(false);

  // Admin Team Management State (Owner only)
  const [admins, setAdmins] = useState<AdminMember[]>([]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteRole, setInviteRole] = useState<AdminRole>('admin');
  const [inviteError, setInviteError] = useState('');
  const [inviting, setInviting] = useState(false);
  const [pendingDeleteAdminId, setPendingDeleteAdminId] = useState<string | null>(null);

  useEffect(() => {
    if (!hasUnsavedChanges) {
      setDraft(siteConfig);
    }
  }, [siteConfig, hasUnsavedChanges]);

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      if (!active) return;
      setUser(nextUser);
      setAuthLoading(true);
      setAuthError('');
      try {
        const result = await checkUserAdminAccess(nextUser);
        if (active) {
          setAccess(result);
        }
      } catch (err) {
        if (active) {
          setAccess({ isAuthorized: false, isOwner: false, role: null, member: null });
          setAuthError(err instanceof Error ? err.message : 'Error verifying admin role');
        }
      } finally {
        if (active) setAuthLoading(false);
      }
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!access.isAuthorized || !access.isOwner) {
      setAdmins([]);
      return;
    }
    const unsubscribe = subscribeToAdminMembers((list) => {
      setAdmins(list);
    });
    return () => unsubscribe();
  }, [access.isAuthorized, access.isOwner]);

  const updateDraft = (updater: (prev: SiteConfig) => SiteConfig) => {
    setDraft((prev) => updater(prev));
    setHasUnsavedChanges(true);
    setSaveMessage(null);
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر تسجيل الدخول عبر Google'
            : 'Échec de connexion Google'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSaveAll = async () => {
    if (!user || !access.isAuthorized) return;
    setSaving(true);
    setSaveMessage(null);
    try {
      await saveSiteConfig(draft, user);
      setHasUnsavedChanges(false);
      setSaveMessage({
        type: 'success',
        text: isAr
          ? 'تم حفظ كافة المتغيرات ونشرها في الموقع مباشرة!'
          : 'Modifications enregistrées et publiées en direct !',
      });
    } catch (err) {
      setSaveMessage({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : isAr
              ? 'فشل حفظ التغييرات'
              : 'Erreur lors de la sauvegarde',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = () => {
    setDraft(getDefaultSiteConfig());
    setHasUnsavedChanges(true);
    setConfirmReset(false);
    setSaveMessage({
      type: 'success',
      text: isAr
        ? 'تمت استعادة الإعدادات الافتراضية في المسودة. اضغط "حفظ" لتطبيقها على الموقع.'
        : 'Valeurs par défaut chargées. Cliquez sur Enregistrer pour publier.',
    });
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !access.isOwner) return;
    const validationErr = validateAdminInviteEmail(inviteEmail);
    if (validationErr) {
      setInviteError(validationErr);
      return;
    }
    setInviteError('');
    setInviting(true);
    try {
      await addAdminMember(inviteEmail, inviteName, inviteRole, user);
      setInviteEmail('');
      setInviteName('');
      setInviteRole('admin');
    } catch (err) {
      setInviteError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setInviting(false);
    }
  };

  const handleAddMenuItem = (target: 'menuItems' | 'comboOffers') => {
    const newItem: MenuItem = {
      id: `${target === 'menuItems' ? 'item' : 'combo'}-${Date.now().toString(36)}`,
      category: target === 'comboOffers' ? 'kesra' : 'kesra',
      name: {
        ar: target === 'comboOffers' ? 'عرض جديد' : 'صنف جديد',
        fr: target === 'comboOffers' ? 'Nouveau Combo' : 'Nouvel Article',
      },
      description: {
        ar: 'وصف الصنف والمكونات الطازجة...',
        fr: 'Description du plat et ingrédients frais...',
      },
      priceDzd: target === 'comboOffers' ? 1200 : 650,
      image: '/src/assets/images/kesra_viande_hachee_1796136940491.webp',
      tag: { ar: '', fr: '' },
      isSignature: false,
      available: true,
    };
    updateDraft((prev) => ({
      ...prev,
      [target]: [...prev[target], newItem],
    }));
  };

  const handleAddReview = () => {
    const newReview: Review = {
      id: `rev-${Date.now().toString(36)}`,
      author: { ar: 'زبون جديد', fr: 'Nouveau Client' },
      neighborhood: { ar: 'باب الزوار، الجزائر العاصمة', fr: 'Bab Ezzouar, Alger' },
      rating: 5,
      quote: { ar: 'خدمة رائعة وطعم مميز.', fr: 'Service impeccable et goût authentique.' },
      orderedItem: { ar: 'كسرة لحم مفروم و 3 أجبان', fr: 'Kesra Viande & 3 Fromages' },
    };
    updateDraft((prev) => ({
      ...prev,
      reviews: [...prev.reviews, newReview].slice(0, SITE_CONFIG_LIMITS.reviewsMax),
    }));
  };

  // Loading state
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0F0F0F] px-4 text-white">
        <div className="rounded-2xl border border-white/10 bg-[#1A1A1A] px-8 py-6 text-center">
          <Lock className="mx-auto h-7 w-7 text-[#F5B014]" />
          <p className="mt-3 text-sm font-semibold text-[#E0E0E0]">
            {isAr ? 'جاري التحقق من صلاحيات الإدارة...' : 'Vérification des droits admin...'}
          </p>
        </div>
      </div>
    );
  }

  // Private Auth Gate (Unauthenticated or Unauthorized)
  if (!user || !access.isAuthorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-dark-marble px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-2xl border border-[#F5B014]/35 bg-[#151515] p-7 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5B014]/15 text-[#FFD15C]">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold text-white">
                  {isAr ? 'لوحة الإدارة الخاصة' : 'Espace Admin Privé'}
                </h1>
                <p className="text-xs text-[#E0E0E0]/75">Fromageli | فرمجلي</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-[#E0E0E0] hover:border-[#F5B014] hover:text-white"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>{isAr ? 'الموقع' : 'Site'}</span>
            </button>
          </div>

          {!user ? (
            <div className="mt-6 space-y-5">
              <p className="text-sm leading-relaxed text-[#E0E0E0]">
                {isAr
                  ? 'هذا القسم خاص بمالك المطعم والأدمينات المخوّلين فقط لتعديل المنيو، الأسعار، التوصيل، وأوقات العمل.'
                  : 'Section privée réservée au propriétaire et aux administrateurs autorisés.'}
              </p>

              {authError && (
                <p className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                  {authError}
                </p>
              )}

              <button
                type="button"
                data-testid="admin-google-signin"
                onClick={handleGoogleSignIn}
                className="gold-glow-btn flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#F5B014] px-5 py-3.5 text-sm font-extrabold text-[#0F0F0F] hover:bg-[#FFD15C]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>
                  {isAr ? 'تسجيل الدخول بحساب Google' : 'Se connecter avec Google'}
                </span>
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-4">
                <p className="text-sm font-bold text-red-300">
                  {isAr
                    ? 'غير مصرح لهذا الحساب بالدخول'
                    : 'Accès non autorisé pour ce compte'}
                </p>
                <p dir="ltr" className="mt-1 font-mono-nums text-xs text-white">
                  {user.email}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#E0E0E0]/85">
                  {isAr
                    ? 'اطلب من مالك الموقع إضافتك في قائمة الأدمينات ثم أعد تسجيل الدخول.'
                    : 'Demandez au propriétaire d’ajouter votre adresse e-mail à la liste des administrateurs.'}
                </p>
              </div>

              {authError && (
                <p className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-200">
                  {authError}
                </p>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#1E1E1E] px-4 py-2.5 text-xs font-bold text-white hover:border-[#F5B014]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>{isAr ? 'تبديل الحساب' : 'Changer de compte'}</span>
                </button>
                <button
                  type="button"
                  onClick={onExitAdmin}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F5B014] px-4 py-2.5 text-xs font-extrabold text-[#0F0F0F] hover:bg-[#FFD15C]"
                >
                  <span>{isAr ? 'العودة للمتجر' : 'Retour au site'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; labelAr: string; labelFr: string; icon: React.ReactNode }[] = [
    {
      id: 'general',
      labelAr: 'الهوية والروابط',
      labelFr: 'Marque & Liens',
      icon: <Settings className="h-4 w-4" />,
    },
    {
      id: 'menu',
      labelAr: `المنيو (${draft.menuItems.length})`,
      labelFr: `Menu (${draft.menuItems.length})`,
      icon: <UtensilsCrossed className="h-4 w-4" />,
    },
    {
      id: 'combos',
      labelAr: `العروض (${draft.comboOffers.length})`,
      labelFr: `Combos (${draft.comboOffers.length})`,
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: 'delivery',
      labelAr: 'التوصيل والتوقيت والآراء',
      labelFr: 'Livraison, Horaires & Avis',
      icon: <Truck className="h-4 w-4" />,
    },
    {
      id: 'admins',
      labelAr: 'إدارة الأدمينات',
      labelFr: 'Équipe Admin',
      icon: <Users className="h-4 w-4" />,
    },
  ];

  const inputClass =
    'w-full rounded-xl border border-white/15 bg-[#0F0F0F] px-3.5 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#F5B014] focus:outline-none';
  const labelClass = 'block text-xs font-bold text-[#FFD15C] mb-1.5';

  return (
    <div className="min-h-screen bg-[#0D0D0D] pb-20 text-white">
      {/* Top Admin Control Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#121212]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5B014] text-[#0F0F0F]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold text-white sm:text-lg">
                  {isAr ? 'لوحة إدارة فرمجلي' : 'Dashboard Fromageli'}
                </h1>
                <span className="rounded-md border border-[#F5B014]/50 bg-[#F5B014]/15 px-2 py-0.5 text-[11px] font-bold text-[#FFD15C]">
                  {access.isOwner
                    ? isAr
                      ? 'المالك (Super Admin)'
                      : 'Propriétaire'
                    : isAr
                      ? 'أدمن'
                      : 'Admin'}
                </span>
              </div>
              <p dir="ltr" className="text-xs text-[#E0E0E0]/70">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasUnsavedChanges && (
              <span className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 text-xs font-bold text-amber-300">
                {isAr ? 'تغييرات غير محفوظة' : 'Modifications non enregistrées'}
              </span>
            )}

            <button
              type="button"
              disabled={saving}
              onClick={handleSaveAll}
              data-testid="admin-save-all"
              className="gold-glow-btn inline-flex items-center gap-2 rounded-xl bg-[#F5B014] px-4 py-2 text-xs font-extrabold text-[#0F0F0F] hover:bg-[#FFD15C] disabled:opacity-60 sm:text-sm"
            >
              <Save className="h-4 w-4" />
              <span>
                {saving
                  ? isAr
                    ? 'جاري الحفظ...'
                    : 'Enregistrement...'
                  : isAr
                    ? 'حفظ ونشر في الموقع'
                    : 'Enregistrer et publier'}
              </span>
            </button>

            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#1A1A1A] px-3.5 py-2 text-xs font-bold text-white hover:border-[#F5B014]"
            >
              <span>{isAr ? 'معاينة الموقع' : 'Voir le site'}</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              aria-label={isAr ? 'تسجيل الخروج' : 'Déconnexion'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#1A1A1A] px-3 py-2 text-xs font-bold text-[#E0E0E0] hover:border-red-400 hover:text-red-300"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">{isAr ? 'خروج' : 'Quitter'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto border-t border-white/5 px-4 py-2.5 sm:px-6 lg:px-8">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#F5B014] text-[#0F0F0F]'
                    : 'bg-[#1A1A1A] text-[#E0E0E0] hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.icon}
                <span>{isAr ? tab.labelAr : tab.labelFr}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        {saveMessage && (
          <div
            className={`mb-6 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-semibold ${
              saveMessage.type === 'success'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500/40 bg-red-500/10 text-red-300'
            }`}
          >
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0" />
              <span>{saveMessage.text}</span>
            </div>
          </div>
        )}

        {/* TAB 1: GENERAL, HERO & LINKS */}
        {activeTab === 'general' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-white/10 bg-[#161616] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h2 className="text-lg font-extrabold text-white">
                  {isAr ? 'الهوية وقسم البطل (Hero)' : 'Identité & Section Hero'}
                </h2>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-[#E0E0E0] hover:border-amber-400 hover:text-amber-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{isAr ? 'استعادة الافتراضي' : 'Réinitialiser'}</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetDefaults}
                      className="rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-[#0F0F0F]"
                    >
                      {isAr ? 'تأكيد الاستعادة' : 'Confirmer'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white"
                    >
                      {isAr ? 'إلغاء' : 'Annuler'}
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className={labelClass}>{isAr ? 'اسم المطعم (عربي)' : 'Nom (AR)'}</label>
                  <input
                    className={inputClass}
                    value={draft.brandAr}
                    maxLength={SITE_CONFIG_LIMITS.brandMax}
                    onChange={(e) => updateDraft((p) => ({ ...p, brandAr: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={labelClass}>{isAr ? 'اسم المطعم (فرنسي)' : 'Nom (FR)'}</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.brandFr}
                    maxLength={SITE_CONFIG_LIMITS.brandMax}
                    onChange={(e) => updateDraft((p) => ({ ...p, brandFr: e.target.value }))}
                  />
                </div>

                <div>
                  <label className={labelClass}>{isAr ? 'عنوان البطل (عربي)' : 'Titre Hero (AR)'}</label>
                  <input
                    className={inputClass}
                    value={draft.heroTitleAr}
                    maxLength={SITE_CONFIG_LIMITS.heroTitleMax}
                    onChange={(e) => updateDraft((p) => ({ ...p, heroTitleAr: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr ? 'الجزء الذهبي في العنوان (عربي)' : 'Mot doré Hero (AR)'}
                  </label>
                  <input
                    className={inputClass}
                    value={draft.heroTitleHighlightAr}
                    maxLength={SITE_CONFIG_LIMITS.heroHighlightMax}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, heroTitleHighlightAr: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>{isAr ? 'عنوان البطل (فرنسي)' : 'Titre Hero (FR)'}</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.heroTitleFr}
                    maxLength={SITE_CONFIG_LIMITS.heroTitleMax}
                    onChange={(e) => updateDraft((p) => ({ ...p, heroTitleFr: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr ? 'الجزء الذهبي في العنوان (فرنسي)' : 'Mot doré Hero (FR)'}
                  </label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.heroTitleHighlightFr}
                    maxLength={SITE_CONFIG_LIMITS.heroHighlightMax}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, heroTitleHighlightFr: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>{isAr ? 'النص الفرعي (عربي)' : 'Sous-titre (AR)'}</label>
                  <input
                    className={inputClass}
                    value={draft.heroSubtitleAr}
                    maxLength={SITE_CONFIG_LIMITS.heroSubtitleMax}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, heroSubtitleAr: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{isAr ? 'النص الفرعي (فرنسي)' : 'Sous-titre (FR)'}</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.heroSubtitleFr}
                    maxLength={SITE_CONFIG_LIMITS.heroSubtitleMax}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, heroSubtitleFr: e.target.value }))
                    }
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>
                    {isAr ? 'رابط صورة البطل الرئيسية (Hero Image URL)' : 'URL Image Hero'}
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      dir="ltr"
                      className={inputClass}
                      value={draft.heroImage}
                      maxLength={SITE_CONFIG_LIMITS.embedUrlMax}
                      onChange={(e) => updateDraft((p) => ({ ...p, heroImage: e.target.value }))}
                    />
                    <img
                      src={draft.heroImage}
                      alt="Hero preview"
                      className="h-14 w-24 shrink-0 rounded-lg border border-white/15 object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Contact, Map & Social */}
            <section className="rounded-2xl border border-white/10 bg-[#161616] p-6">
              <h2 className="border-b border-white/10 pb-4 text-lg font-extrabold text-white">
                {isAr ? 'الهاتف، الموقع، والخرائط والسوشيال ميديا' : 'Téléphone, Adresse, Maps & Réseaux'}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    {isAr ? 'رقم واتساب (أرقام فقط مع 213)' : 'Numéro WhatsApp (chiffres 213...)'}
                  </label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.whatsappNumber}
                    maxLength={SITE_CONFIG_LIMITS.whatsappMax}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        whatsappNumber: e.target.value.replace(/\D/g, ''),
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr ? 'رقم الهاتف المعروض للزبائن' : 'Téléphone affiché'}
                  </label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.displayPhone}
                    maxLength={SITE_CONFIG_LIMITS.displayPhoneMax}
                    onChange={(e) => updateDraft((p) => ({ ...p, displayPhone: e.target.value }))}
                  />
                </div>

                <div>
                  <label className={labelClass}>{isAr ? 'العنوان (عربي)' : 'Adresse (AR)'}</label>
                  <input
                    className={inputClass}
                    value={draft.addressAr}
                    maxLength={SITE_CONFIG_LIMITS.addressMax}
                    onChange={(e) => updateDraft((p) => ({ ...p, addressAr: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={labelClass}>{isAr ? 'العنوان (فرنسي)' : 'Adresse (FR)'}</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.addressFr}
                    maxLength={SITE_CONFIG_LIMITS.addressMax}
                    onChange={(e) => updateDraft((p) => ({ ...p, addressFr: e.target.value }))}
                  />
                </div>

                <div>
                  <label className={labelClass}>{isAr ? 'إحداثيات GPS' : 'Coordonnées GPS'}</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.coordinatesDisplay}
                    maxLength={SITE_CONFIG_LIMITS.coordinatesMax}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, coordinatesDisplay: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr
                      ? 'رابط تقييمات Google (اتركه فارغاً لإخفاء الزر)'
                      : 'Lien Avis Google (vide = masqué)'}
                  </label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    placeholder="https://g.page/r/..."
                    value={draft.googleReviewsUrl}
                    maxLength={SITE_CONFIG_LIMITS.urlMax}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, googleReviewsUrl: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    {isAr ? 'رابط خرائط قوقل (Directions)' : 'Lien Google Maps'}
                  </label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.googleMapsUrl}
                    maxLength={SITE_CONFIG_LIMITS.urlMax}
                    onChange={(e) => updateDraft((p) => ({ ...p, googleMapsUrl: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr ? 'رابط تضمين الخريطة (Embed URL)' : 'URL Embed Google Maps'}
                  </label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.googleMapsEmbedUrl}
                    maxLength={SITE_CONFIG_LIMITS.embedUrlMax}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, googleMapsEmbedUrl: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>Instagram URL</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.social.instagram}
                    maxLength={SITE_CONFIG_LIMITS.socialUrlMax}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        social: { ...p.social, instagram: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Facebook URL</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.social.facebook}
                    maxLength={SITE_CONFIG_LIMITS.socialUrlMax}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        social: { ...p.social, facebook: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>TikTok URL</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.social.tiktok}
                    maxLength={SITE_CONFIG_LIMITS.socialUrlMax}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        social: { ...p.social, tiktok: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2 & TAB 3: MENU ITEMS OR COMBOS */}
        {(activeTab === 'menu' || activeTab === 'combos') && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  {activeTab === 'menu'
                    ? isAr
                      ? 'أصناف المنيو والأسعار'
                      : 'Articles du Menu & Prix'
                    : isAr
                      ? 'العروض والبوكسات المتكاملة'
                      : 'Combos & Formules'}
                </h2>
                <p className="text-xs text-[#E0E0E0]/75">
                  {isAr
                    ? 'عدّل الأسعار، الأسماء، الصور، أو أوقف صنفاً مؤقتاً بدون حذفه.'
                    : 'Modifiez les prix, textes, images ou désactivez temporairement un article.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleAddMenuItem(activeTab === 'menu' ? 'menuItems' : 'comboOffers')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5B014] px-4 py-2.5 text-xs font-extrabold text-[#0F0F0F] hover:bg-[#FFD15C]"
              >
                <Plus className="h-4 w-4" />
                <span>
                  {activeTab === 'menu'
                    ? isAr
                      ? 'إضافة طبق جديد'
                      : 'Ajouter un plat'
                    : isAr
                      ? 'إضافة عرض جديد'
                      : 'Ajouter un combo'}
                </span>
              </button>
            </div>

            {(activeTab === 'menu' ? draft.menuItems : draft.comboOffers).map((item, idx) => {
              const targetKey = activeTab === 'menu' ? 'menuItems' : 'comboOffers';
              const updateItem = (patch: Partial<MenuItem>) => {
                updateDraft((prev) => ({
                  ...prev,
                  [targetKey]: prev[targetKey].map((entry, i) =>
                    i === idx ? { ...entry, ...patch } : entry
                  ),
                }));
              };

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-[#161616] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name[lang]}
                          className="h-12 w-16 rounded-lg border border-white/15 object-cover"
                        />
                      )}
                      <div>
                        <p className="text-sm font-bold text-white">{item.name.ar}</p>
                        <p dir="ltr" className="font-mono-nums text-xs text-[#FFD15C]">
                          {item.priceDzd} DZD
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateItem({ available: item.available === false })}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-bold ${
                          item.available === false
                            ? 'border-red-500/40 bg-red-500/15 text-red-300'
                            : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {item.available === false
                          ? isAr
                            ? 'غير متوفر'
                            : 'Indisponible'
                          : isAr
                            ? 'متوفر'
                            : 'Disponible'}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            [targetKey]: prev[targetKey].filter((_, i) => i !== idx),
                          }))
                        }
                        aria-label={isAr ? 'حذف الصنف' : 'Supprimer'}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-red-400 hover:border-red-500/50 hover:bg-red-500/15"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                      <label className={labelClass}>{isAr ? 'الاسم (عربي)' : 'Nom (AR)'}</label>
                      <input
                        className={inputClass}
                        value={item.name.ar}
                        onChange={(e) =>
                          updateItem({ name: { ...item.name, ar: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>{isAr ? 'الاسم (فرنسي)' : 'Nom (FR)'}</label>
                      <input
                        dir="ltr"
                        className={inputClass}
                        value={item.name.fr}
                        onChange={(e) =>
                          updateItem({ name: { ...item.name, fr: e.target.value } })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelClass}>{isAr ? 'السعر (دج)' : 'Prix (DZD)'}</label>
                        <input
                          dir="ltr"
                          type="number"
                          min={0}
                          max={100000}
                          className={inputClass}
                          value={item.priceDzd}
                          onChange={(e) =>
                            updateItem({ priceDzd: Number(e.target.value) || 0 })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelClass}>{isAr ? 'التصنيف' : 'Catégorie'}</label>
                        <select
                          className={inputClass}
                          value={item.category}
                          onChange={(e) =>
                            updateItem({
                              category: e.target.value as MenuItem['category'],
                            })
                          }
                        >
                          <option value="kesra">{isAr ? 'كسرة محشية' : 'Kesra Farcie'}</option>
                          <option value="sandwich">{isAr ? 'ساندويتش 3 أجبان' : 'Trois Fromages'}</option>
                          <option value="extras">{isAr ? 'إضافات ومشروبات' : 'Extras & Boissons'}</option>
                        </select>
                      </div>
                    </div>

                    <div className="md:col-span-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div>
                        <label className={labelClass}>{isAr ? 'الوصف (عربي)' : 'Description (AR)'}</label>
                        <textarea
                          rows={2}
                          className={inputClass}
                          value={item.description.ar}
                          onChange={(e) =>
                            updateItem({
                              description: { ...item.description, ar: e.target.value },
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelClass}>{isAr ? 'الوصف (فرنسي)' : 'Description (FR)'}</label>
                        <textarea
                          dir="ltr"
                          rows={2}
                          className={inputClass}
                          value={item.description.fr}
                          onChange={(e) =>
                            updateItem({
                              description: { ...item.description, fr: e.target.value },
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>{isAr ? 'الوسم (عربي - اختياري)' : 'Badge (AR)'}</label>
                      <input
                        className={inputClass}
                        value={item.tag?.ar ?? ''}
                        onChange={(e) =>
                          updateItem({
                            tag: { ar: e.target.value, fr: item.tag?.fr ?? '' },
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>{isAr ? 'الوسم (فرنسي - اختياري)' : 'Badge (FR)'}</label>
                      <input
                        dir="ltr"
                        className={inputClass}
                        value={item.tag?.fr ?? ''}
                        onChange={(e) =>
                          updateItem({
                            tag: { ar: item.tag?.ar ?? '', fr: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>{isAr ? 'مسار / رابط الصورة' : 'URL Image'}</label>
                      <input
                        dir="ltr"
                        className={inputClass}
                        value={item.image ?? ''}
                        placeholder="/src/assets/images/..."
                        onChange={(e) => updateItem({ image: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 4: DELIVERY, OPENING HOURS & REVIEWS */}
        {activeTab === 'delivery' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-white/10 bg-[#161616] p-6">
              <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                <Truck className="h-5 w-5 text-[#F5B014]" />
                <h2 className="text-lg font-extrabold text-white">
                  {isAr ? 'إعدادات التوصيل والأسعار' : 'Paramètres de livraison'}
                </h2>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className={labelClass}>{isAr ? 'سعر التوصيل (دج)' : 'Frais livraison (DZD)'}</label>
                  <input
                    dir="ltr"
                    type="number"
                    min={0}
                    max={10000}
                    className={inputClass}
                    value={draft.delivery.deliveryFeeDzd}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        delivery: {
                          ...p.delivery,
                          deliveryFeeDzd: Number(e.target.value) || 0,
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr ? 'التوصيل المجاني فوق (دج)' : 'Gratuit dès (DZD)'}
                  </label>
                  <input
                    dir="ltr"
                    type="number"
                    min={0}
                    max={50000}
                    className={inputClass}
                    value={draft.delivery.freeDeliveryThresholdDzd}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        delivery: {
                          ...p.delivery,
                          freeDeliveryThresholdDzd: Number(e.target.value) || 0,
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr ? 'الحد الأدنى للطلب للتوصيل (دج)' : 'Minimum commande (DZD)'}
                  </label>
                  <input
                    dir="ltr"
                    type="number"
                    min={0}
                    max={20000}
                    className={inputClass}
                    value={draft.delivery.minOrderDzd}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        delivery: {
                          ...p.delivery,
                          minOrderDzd: Number(e.target.value) || 0,
                        },
                      }))
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>{isAr ? 'مدة التوصيل (عربي)' : 'Délai (AR)'}</label>
                  <input
                    className={inputClass}
                    value={draft.delivery.estimatedTimeAr}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        delivery: { ...p.delivery, estimatedTimeAr: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>{isAr ? 'مدة التوصيل (فرنسي)' : 'Délai (FR)'}</label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.delivery.estimatedTimeFr}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        delivery: { ...p.delivery, estimatedTimeFr: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="md:col-span-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>{isAr ? 'مناطق التوصيل (عربي)' : 'Zones (AR)'}</label>
                    <input
                      className={inputClass}
                      value={draft.delivery.zonesAr}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          delivery: { ...p.delivery, zonesAr: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>{isAr ? 'مناطق التوصيل (فرنسي)' : 'Zones (FR)'}</label>
                    <input
                      dir="ltr"
                      className={inputClass}
                      value={draft.delivery.zonesFr}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          delivery: { ...p.delivery, zonesFr: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Hours */}
            <section className="rounded-2xl border border-white/10 bg-[#161616] p-6">
              <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                <Clock className="h-5 w-5 text-[#F5B014]" />
                <h2 className="text-lg font-extrabold text-white">
                  {isAr ? 'أوقات العمل وحالة الفتح التلقائية' : 'Horaires & statut automatique'}
                </h2>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
                <div>
                  <label className={labelClass}>
                    {isAr ? 'ساعة الفتح (السبت - الخميس)' : 'Heure ouverture (Sam-Jeu)'}
                  </label>
                  <input
                    dir="ltr"
                    type="number"
                    min={0}
                    max={23}
                    className={inputClass}
                    value={draft.openHourSatThu}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        openHourSatThu: Math.min(23, Math.max(0, Number(e.target.value) || 0)),
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr ? 'نص التوقيت (السبت - الخميس)' : 'Texte horaire (Sam-Jeu)'}
                  </label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.hoursSatThuTime}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, hoursSatThuTime: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr ? 'ساعة الفتح (الجمعة)' : 'Heure ouverture (Vendredi)'}
                  </label>
                  <input
                    dir="ltr"
                    type="number"
                    min={0}
                    max={23}
                    className={inputClass}
                    value={draft.openHourFri}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        openHourFri: Math.min(23, Math.max(0, Number(e.target.value) || 0)),
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {isAr ? 'نص التوقيت (الجمعة)' : 'Texte horaire (Vendredi)'}
                  </label>
                  <input
                    dir="ltr"
                    className={inputClass}
                    value={draft.hoursFriTime}
                    onChange={(e) =>
                      updateDraft((p) => ({ ...p, hoursFriTime: e.target.value }))
                    }
                  />
                </div>
              </div>
            </section>

            {/* Reviews */}
            <section className="rounded-2xl border border-white/10 bg-[#161616] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <MessageSquareQuote className="h-5 w-5 text-[#F5B014]" />
                  <h2 className="text-lg font-extrabold text-white">
                    {isAr ? 'آراء الزبائن' : 'Avis Clients'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleAddReview}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5B014] px-3.5 py-2 text-xs font-extrabold text-[#0F0F0F] hover:bg-[#FFD15C]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{isAr ? 'إضافة رأي' : 'Ajouter un avis'}</span>
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {draft.reviews.map((rev, idx) => {
                  const updateReview = (patch: Partial<Review>) => {
                    updateDraft((prev) => ({
                      ...prev,
                      reviews: prev.reviews.map((r, i) => (i === idx ? { ...r, ...patch } : r)),
                    }));
                  };

                  return (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-white/10 bg-[#111111] p-4"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-bold text-[#FFD15C]">
                          #{idx + 1} · {rev.author[lang]}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              reviews: p.reviews.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                        <input
                          className={inputClass}
                          placeholder="الاسم (عربي)"
                          value={rev.author.ar}
                          onChange={(e) =>
                            updateReview({ author: { ...rev.author, ar: e.target.value } })
                          }
                        />
                        <input
                          dir="ltr"
                          className={inputClass}
                          placeholder="Nom (FR)"
                          value={rev.author.fr}
                          onChange={(e) =>
                            updateReview({ author: { ...rev.author, fr: e.target.value } })
                          }
                        />
                        <input
                          dir="ltr"
                          type="number"
                          min={1}
                          max={5}
                          className={inputClass}
                          value={rev.rating}
                          onChange={(e) =>
                            updateReview({
                              rating: Math.min(5, Math.max(1, Number(e.target.value) || 5)),
                            })
                          }
                        />
                        <input
                          className={inputClass}
                          placeholder="الحي (عربي)"
                          value={rev.neighborhood.ar}
                          onChange={(e) =>
                            updateReview({
                              neighborhood: { ...rev.neighborhood, ar: e.target.value },
                            })
                          }
                        />
                        <input
                          dir="ltr"
                          className={inputClass}
                          placeholder="Quartier (FR)"
                          value={rev.neighborhood.fr}
                          onChange={(e) =>
                            updateReview({
                              neighborhood: { ...rev.neighborhood, fr: e.target.value },
                            })
                          }
                        />
                        <input
                          className={inputClass}
                          placeholder="الطلب (عربي)"
                          value={rev.orderedItem.ar}
                          onChange={(e) =>
                            updateReview({
                              orderedItem: { ...rev.orderedItem, ar: e.target.value },
                            })
                          }
                        />
                        <textarea
                          rows={2}
                          className={`${inputClass} md:col-span-2`}
                          placeholder="نص التقييم (عربي)"
                          value={rev.quote.ar}
                          onChange={(e) =>
                            updateReview({ quote: { ...rev.quote, ar: e.target.value } })
                          }
                        />
                        <textarea
                          dir="ltr"
                          rows={2}
                          className={inputClass}
                          placeholder="Avis (FR)"
                          value={rev.quote.fr}
                          onChange={(e) =>
                            updateReview({ quote: { ...rev.quote, fr: e.target.value } })
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 5: ADMINS & PERMISSIONS (RBAC) */}
        {activeTab === 'admins' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-[#F5B014]/35 bg-[#161616] p-6">
              <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
                <ShieldCheck className="h-5 w-5 text-[#F5B014]" />
                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    {isAr ? 'مالك الموقع الرئيسي' : 'Propriétaire Principal'}
                  </h2>
                  <p className="text-xs text-[#E0E0E0]/75">
                    {isAr
                      ? 'حساب المالك محمي ولا يمكن حذفه، ويمتلك صلاحية إدارة قائمة الأدمينات.'
                      : 'Le compte propriétaire est protégé et gère les accès administrateurs.'}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#101010] px-4 py-3">
                <div>
                  <p className="text-sm font-bold text-white">
                    {isAr ? 'مالك مطعم فرمجلي' : 'Propriétaire Fromageli'}
                  </p>
                  <p dir="ltr" className="font-mono-nums text-xs text-[#FFD15C]">
                    {OWNER_EMAIL}
                  </p>
                </div>
                <span className="rounded-lg bg-[#F5B014] px-3 py-1 text-xs font-extrabold text-[#0F0F0F]">
                  Owner
                </span>
              </div>
            </section>

            {access.isOwner ? (
              <>
                <section className="rounded-2xl border border-white/10 bg-[#161616] p-6">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                    <UserPlus className="h-5 w-5 text-[#F5B014]" />
                    <h2 className="text-lg font-extrabold text-white">
                      {isAr ? 'إضافة شخص كأدمن للتعديل في الموقع' : 'Ajouter un administrateur'}
                    </h2>
                  </div>

                  <form
                    onSubmit={handleAddAdmin}
                    className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12"
                  >
                    <div className="md:col-span-5">
                      <label className={labelClass}>
                        {isAr ? 'البريد الإلكتروني (حساب Google)' : 'Email Google'}
                      </label>
                      <input
                        dir="ltr"
                        type="email"
                        required
                        placeholder="staff@gmail.com"
                        className={inputClass}
                        value={inviteEmail}
                        onChange={(e) => {
                          setInviteEmail(e.target.value);
                          setInviteError('');
                        }}
                      />
                    </div>
                    <div className="md:col-span-4">
                      <label className={labelClass}>{isAr ? 'الاسم المعروض' : 'Nom affiché'}</label>
                      <input
                        placeholder={isAr ? 'مثال: كريم - مسؤول المنيو' : 'Ex: Karim - Gérant'}
                        className={inputClass}
                        value={inviteName}
                        maxLength={SITE_CONFIG_LIMITS.adminDisplayNameMax}
                        onChange={(e) => setInviteName(e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-3 flex items-end">
                      <button
                        type="submit"
                        disabled={inviting}
                        data-testid="add-admin-submit"
                        className="gold-glow-btn inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5B014] px-4 text-sm font-extrabold text-[#0F0F0F] hover:bg-[#FFD15C] disabled:opacity-60"
                      >
                        <UserPlus className="h-4 w-4" />
                        <span>
                          {inviting
                            ? isAr
                              ? 'جاري الإضافة...'
                              : 'Ajout...'
                            : isAr
                              ? 'إضافة كأدمن'
                              : 'Ajouter Admin'}
                        </span>
                      </button>
                    </div>
                  </form>

                  {inviteError && (
                    <p className="mt-3 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs font-medium text-red-300">
                      {inviteError}
                    </p>
                  )}
                </section>

                <section className="rounded-2xl border border-white/10 bg-[#161616] p-6">
                  <h3 className="border-b border-white/10 pb-3 text-base font-extrabold text-white">
                    {isAr
                      ? `الأدمينات المضافون (${admins.length})`
                      : `Administrateurs ajoutés (${admins.length})`}
                  </h3>

                  {admins.length === 0 ? (
                    <p className="mt-4 text-sm text-[#E0E0E0]/75">
                      {isAr
                        ? 'لم تتم إضافة أي أدمن مساعد بعد. أضف البريد الإلكتروني لأي شخص تمنحه صلاحية تعديل الموقع أعلاه.'
                        : 'Aucun administrateur secondaire ajouté pour le moment.'}
                    </p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {admins
                        .filter((m) => m.id !== emailToAdminId(OWNER_EMAIL))
                        .map((member) => (
                          <div
                            key={member.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#101010] px-4 py-3"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-white">
                                  {member.displayName}
                                </span>
                                <span
                                  className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                                    member.active
                                      ? 'bg-emerald-500/15 text-emerald-300'
                                      : 'bg-red-500/15 text-red-300'
                                  }`}
                                >
                                  {member.active
                                    ? isAr
                                      ? 'مفعّل'
                                      : 'Actif'
                                    : isAr
                                      ? 'موقوف'
                                      : 'Suspendu'}
                                </span>
                              </div>
                              <p dir="ltr" className="font-mono-nums text-xs text-[#E0E0E0]/75">
                                {member.email}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updateAdminMember(member.id, { active: !member.active })
                                }
                                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-white hover:border-[#F5B014]"
                              >
                                {member.active
                                  ? isAr
                                    ? 'إيقاف مؤقت'
                                    : 'Suspendre'
                                  : isAr
                                    ? 'تفعيل'
                                    : 'Activer'}
                              </button>

                              {pendingDeleteAdminId === member.id ? (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      await deleteAdminMember(member.id);
                                      setPendingDeleteAdminId(null);
                                    }}
                                    className="rounded-lg bg-red-500 px-2.5 py-1.5 text-xs font-bold text-white"
                                  >
                                    {isAr ? 'تأكيد' : 'Confirmer'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPendingDeleteAdminId(null)}
                                    className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs text-white"
                                  >
                                    {isAr ? 'إلغاء' : 'Annuler'}
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteAdminId(member.id)}
                                  aria-label={isAr ? 'حذف الأدمن' : 'Supprimer'}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-red-400 hover:border-red-500/50 hover:bg-red-500/15"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </section>
              </>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#161616] p-6 text-sm text-[#E0E0E0]">
                {isAr
                  ? 'يمكن لمالك الموقع الرئيسي فقط إضافة أو إزالة الأدمينات، بينما يمكنك تعديل جميع إعدادات المنيو والأسعار والتوصيل والمحتوى.'
                  : 'Seul le propriétaire principal peut gérer les membres admin. Vous pouvez modifier tous les réglages du site.'}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
