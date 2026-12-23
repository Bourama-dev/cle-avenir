# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 990 files · ~461,160 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3510 nodes · 14752 edges · 184 communities (117 shown, 67 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `25a02f6a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- Button
- App.jsx
- react
- Input
- Card
- careerMatching.js
- JobExplorer.jsx
- cn
- SelectContent
- riasecMatchingAlgorithm.js
- AnimatedItem
- dependencies
- AdminDashboard.jsx
- SectorFilterEnhanced.jsx
- sidebar.jsx
- lucide-react
- establishmentService.js
- FilterPanel.jsx
- CVUploadSection.jsx
- vite.config.js
- DialogContent
- button.jsx
- aiInterviewService.js
- mammoth
- ActualitesDetailPage.jsx
- AdaptiveTestResults.jsx
- LyceeDetailPage.jsx
- toaster.jsx
- Separator
- ui/use-toast.js
- MyDocumentsPage.jsx
- react-helmet-async
- stringUtils.js
- input-group.jsx
- matchingUtils.js
- TabsList
- realDataServices.test.js
- install-missing-components.js
- EstablishmentsTable.jsx
- CookiePolicyPage.jsx
- ContentManagementPage.jsx
- CVTemplate.jsx
- ProfilePage.jsx
- linkedData.js
- react-router-dom
- LandingHeroPage.jsx
- HowItWorksPage.jsx
- securityService.js
- selection-mode-script.js
- ast-utils.js
- Switch
- metierRecommendationService.js
- HomePage.jsx
- components.json
- WidgetErrorBoundary
- menubar.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- EnhancedJobFilters.jsx
- devDependencies
- CVBuilderPage.jsx
- geoService.js
- AdminEstablishmentDashboard.jsx
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- markdownUtils.jsx
- metierRecommendationService.js
- FormationDetailsPanel.jsx
- ChatInterface.jsx
- ProfileResultsPage.jsx
- metierScoringService.js
- formation-finder/LocationFilter.jsx
- form.jsx
- ProtectedRoute.jsx
- validateSignupForm.js
- MetierDetailPage.jsx
- bcryptjs
- contextualRecommendationService.js
- adaptiveTestLogic.js
- CleoProfileBuilder.jsx
- useAuth
- cmdk
- @dnd-kit/utilities@^3.2.2
- AdminGdprDocs.jsx
- DiplomaSearch.jsx
- JobDetailPage.jsx
- HelpButton.jsx
- @emailjs/browser@^3.12.1
- notifications/NotificationBell.jsx
- careerProfileEmbeddingsService.js
- package.json
- @radix-ui/react-accordion
- navigation-menu.jsx
- ImprovedSignupProgressBar.jsx
- MobileBottomNav.jsx
- chart.jsx
- @radix-ui/react-alert-dialog
- @radix-ui/react-navigation-menu
- educationApi.js
- monitoringService.js
- MetiersExplorer.jsx
- @radix-ui/react-progress
- ErrorBoundary
- lucide-react
- @radix-ui/react-slider
- @radix-ui/react-toast
- react-dom
- PasswordGenerator.jsx
- tailwind-merge
- empty.jsx
- BlogCarousel.jsx
- recharts
- LearningPathPage.jsx
- Dashboard.jsx
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- terser@^5.37.0
- dimensions.js
- framer-motion
- invoiceService.js
- @vercel/analytics
- semanticMatchingErrorHandler.js
- SignupPage.jsx
- scripts
- eventTracker.js
- FormInput.jsx
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- TestFlowDebugger.jsx
- RGPDCompliance.js
- PersonalizedPlanPage.jsx
- useEstablishmentAuth
- web-vitals
- coverLetterTemplates.js
- expandedQuestions.js
- vercel.json
- enrichedQuestions.js
- personalityProfiles.js
- testProfiles.js
- securityHeaders.js
- AggregationService.js
- AlertingService.js
- AnomalyDetectionService.js
- ComparativeAnalysisService.js
- CorrelationAnalysisService.js
- DistributionAnalysisService.js
- DiversityAnalysisService.js
- EngagementAnalysisService.js
- ForecastingService.js
- LevelAnalysisService.js
- PedagogicalAnalysisService.js
- PerformanceAnalysisService.js
- ProfileAnalysisService.js
- RecommendationAnalysisService.js
- SegmentationService.js
- TrendAnalysisService.js
- AnalyticsService.js
- privacyExportService.js
- tailwindcss-animate
- @radix-ui/react-hover-card
- @supabase/supabase-js
- @vercel/speed-insights
- CleoWidget.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 630 edges
2. `Button` - 584 edges
3. `lucide-react` - 466 edges
4. `cn()` - 394 edges
5. `Card` - 375 edges
6. `CardContent` - 334 edges
7. `useToast()` - 266 edges
8. `Badge()` - 260 edges
9. `customSupabaseClient` - 217 edges
10. `CardHeader` - 209 edges

## Surprising Connections (you probably didn't know these)
- `TestProgressBar()` --calls--> `Progress`  [EXTRACTED]
  src/components/adaptive-test/TestProgressBar.jsx → src/components/ui/progress.jsx
- `DropdownMenuShortcut()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/dropdown-menu.jsx → src/lib/utils.js
- `AdaptiveTestPage()` --calls--> `AdaptiveTestInterface()`  [EXTRACTED]
  src/pages/AdaptiveTestPage.jsx → src/components/adaptive-test/AdaptiveTestInterface.jsx
- `ParentalConsentPage()` --calls--> `Button`  [EXTRACTED]
  src/pages/ParentalConsentPage.jsx → src/components/ui/button.jsx
- `Empty()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/empty.jsx → src/lib/utils.js

## Import Cycles
- None detected.

## Communities (184 total, 67 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.03
Nodes (38): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+30 more)

### Community 1 - "Button"
Cohesion: 0.07
Nodes (78): EstablishmentLinkCard(), EnhancedQuestionCard(), AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminLaunchControl(), AdminLegalVersions(), SLUG_LABELS (+70 more)

### Community 2 - "App.jsx"
Cohesion: 0.04
Nodes (94): AboutPage, AccountPage, ActionPlanPage, ActualitesDetailPage, ActualitesPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers (+86 more)

### Community 3 - "react"
Cohesion: 0.06
Nodes (7): react, BlurredMatches(), UnlockCTA(), BlogLoadingState(), SkeletonBlogCard(), ThemeContext, DEFAULT_FILTERS

### Community 4 - "Input"
Cohesion: 0.11
Nodes (32): ALLOWED_TYPES, BlogForm(), MetierForm(), OffreForm(), EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentForm(), ColorSettings() (+24 more)

### Community 5 - "Card"
Cohesion: 0.05
Nodes (54): UserProfilePreview(), AdminOverview(), ActionButton(), EstablishmentActions(), EstablishmentStats(), CareerProgressionChart(), EducationRequirements(), SkillsDistributionPie() (+46 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.17
Nodes (32): buildReasons(), cacheGet(), cacheSet(), clamp01(), clamp100(), dimensionStrength01(), escapeKey(), extractFeaturesForRome() (+24 more)

### Community 7 - "JobExplorer.jsx"
Cohesion: 0.05
Nodes (54): CompanyCard(), hiringLabel(), CompanySectorFilter(), SECTORS, EmployerInfo(), EmployerLogo(), departmentOf(), EmployerTile() (+46 more)

### Community 8 - "cn"
Cohesion: 0.06
Nodes (49): QuestionChoice(), EstablishmentMenu(), MenuItem(), CleoModeSelector(), modes, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem (+41 more)

### Community 9 - "SelectContent"
Cohesion: 0.11
Nodes (36): FormationForm(), EstablishmentFilters(), AdminTestsFilters(), LanguageSettings(), AlternanceFilters(), jobCategories, levels, locations (+28 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.06
Nodes (35): AdaptiveOrientationTest(), CAREERS, questions, RIASEC_DESCRIPTIONS, generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains() (+27 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.05
Nodes (65): categories, FAQCategories(), FAQSearch(), AudienceSection(), SEGMENTS, B2BSection(), BenefitsStatsSection(), CountUp() (+57 more)

### Community 12 - "dependencies"
Cohesion: 0.04
Nodes (51): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.1.0, @dnd-kit/core@^6.1.0 (+43 more)

### Community 13 - "AdminDashboard.jsx"
Cohesion: 0.14
Nodes (24): AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard(), AdminDashboardLoader(), AdminDataRequests, AdminEstablishments, AdminGdprDocs (+16 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.13
Nodes (25): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem, AccordionTrigger (+17 more)

### Community 15 - "sidebar.jsx"
Cohesion: 0.09
Nodes (25): SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader (+17 more)

### Community 16 - "lucide-react"
Cohesion: 0.07
Nodes (28): lucide-react, BlurredMetierCard(), CareerCard(), CareerDetails(), CleoProfileWidget(), CookieConsent(), DashboardOverview(), onActivate() (+20 more)

### Community 17 - "establishmentService.js"
Cohesion: 0.14
Nodes (8): EVENT_TYPES, METADATA_EXAMPLES, EDITABLE_FIELDS, ESTABLISHMENT_COLUMNS, EstablishmentService, normalizeEmails(), syncAuthorizedEmails(), EventLogger

### Community 18 - "FilterPanel.jsx"
Cohesion: 0.25
Nodes (13): AdminSidebar(), FilterPanel(), EnhancedFormationFilters(), EnhancedJobFilters(), SheetContent, SheetDescription, SheetFooter(), SheetHeader() (+5 more)

### Community 19 - "CVUploadSection.jsx"
Cohesion: 0.06
Nodes (41): pdfjs-dist, MetierErrorState(), CVDataReview(), CVUploadSection(), SetupGuide(), StripeProvider(), Alert, AlertDescription (+33 more)

### Community 20 - "vite.config.js"
Cohesion: 0.15
Nodes (10): vite@^4.4.5, @vitejs/plugin-react@^4.0.3, __dirname, __filename, selectionModePlugin(), iframeRouteRestorationPlugin(), vite, @vitejs/plugin-react (+2 more)

### Community 21 - "DialogContent"
Cohesion: 0.06
Nodes (96): ShareResults(), AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), EtablissementsTab(), AdminBlog(), AdminEstablishments() (+88 more)

### Community 22 - "button.jsx"
Cohesion: 0.07
Nodes (44): SettingsPreview(), ContextPanel(), AIInsightsWidget(), JobsSection(), FilterSummary(), FormationCertification(), FormationDebouches(), FormationOffres() (+36 more)

### Community 23 - "aiInterviewService.js"
Cohesion: 0.10
Nodes (16): InterviewResults(), scoreColor(), icons, InterviewSetup(), QUESTION_COUNTS, LiveInterview(), InterviewPage(), aiInterviewService (+8 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.12
Nodes (27): MetaTags(), CURATED_ARTICLES, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard(), ArticleView(), buildKPIs() (+19 more)

### Community 26 - "AdaptiveTestResults.jsx"
Cohesion: 0.23
Nodes (10): AdaptiveTestResults(), ResultsHeader(), matchProfileToMetiers(), PROFILE_MAPPINGS, VALID_COMPETENCIES, VALID_PROFILE_TYPES, VALID_SECTORS, validateMatchingInputs() (+2 more)

### Community 27 - "LyceeDetailPage.jsx"
Cohesion: 0.07
Nodes (30): Footer(), TYPE_BADGE, TYPE_ICON, TYPE_ICON_BG, FooterBackgroundGradient(), TextHoverEffect(), CATEGORY_STYLES, classifyFormation() (+22 more)

### Community 28 - "toaster.jsx"
Cohesion: 0.33
Nodes (8): Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport, Toaster()

### Community 29 - "Separator"
Cohesion: 0.12
Nodes (20): ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, FieldSeparator(), Item(), ItemActions(), ItemContent() (+12 more)

### Community 30 - "ui/use-toast.js"
Cohesion: 0.17
Nodes (19): AdminDataRequests(), formatDate(), isLate(), AlternanceCard(), AlternanceFinder(), formatDate(), PrivacyRequestForm(), actionTypes (+11 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.10
Nodes (36): ActionButton(), QuickActions(), SettingsImportExport(), useSettingsNotifications(), CoverLetterRenderer(), CoverLetterTemplate1(), CoverLetterTemplate2(), CoverLetterTemplate3() (+28 more)

### Community 32 - "react-helmet-async"
Cohesion: 0.09
Nodes (14): react-helmet-async, App(), CookieConsentBanner(), TITLES, StructuredData(), endDrag(), findScroller(), installDragScroll() (+6 more)

### Community 33 - "stringUtils.js"
Cohesion: 0.40
Nodes (7): quickMatchTest(), testCareerMatching(), classifyProfile(), matchProfessions(), TRAIT_KEYWORD_MAPPING, normalizedEquals(), normalizeStr()

### Community 34 - "input-group.jsx"
Cohesion: 0.28
Nodes (8): InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea()

### Community 35 - "matchingUtils.js"
Cohesion: 0.11
Nodes (19): ConfidenceIndicator(), MATCHING_CONFIG, advancedMatchingService, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility(), calculateValueAlignment() (+11 more)

### Community 36 - "TabsList"
Cohesion: 0.05
Nodes (66): AdminSettings(), ActivityCard(), CleoActivitySystem(), CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences() (+58 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.15
Nodes (14): adaptiveTestQuestions, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, realBlogDataService, realCareerDataService, realEstablishmentDataService, realFormationDataService (+6 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.05
Nodes (36): EDIT_MODE_STYLES, POPUP_STYLES, __dirname, __filename, inlineEditDevPlugin(), auditor, __dirname, DIST_DIR (+28 more)

### Community 39 - "EstablishmentsTable.jsx"
Cohesion: 0.17
Nodes (7): AdminBadge(), AdminButton(), BadgesWidget(), TooltipContent, socialMediaService, getUserProfile(), isUserAdmin()

### Community 40 - "CookiePolicyPage.jsx"
Cohesion: 0.29
Nodes (6): CookiePreferences(), LegalLayout(), navItems, ConditionsGeneralesPage(), CookiePolicyPage(), PolitiqueConfidentialitePage()

### Community 41 - "ContentManagementPage.jsx"
Cohesion: 0.29
Nodes (7): ALLOWED_IMAGE_TYPES, BLOG_CATEGORIES, BlogSection(), ContentManagementPage(), EMPTY_FORM, LEGAL_DEFAULTS, SECTIONS

### Community 42 - "CVTemplate.jsx"
Cohesion: 0.13
Nodes (21): uuid@^14.0.1, uuid, CVErrorBoundary, CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2() (+13 more)

### Community 43 - "ProfilePage.jsx"
Cohesion: 0.12
Nodes (24): STATUS_ICONS, statuses, EDUCATION_LEVELS, INTEREST_OPTIONS, normalizeEducationLevel(), normalizeInterests(), normalizeStatus(), OLD_INTERESTS (+16 more)

### Community 44 - "linkedData.js"
Cohesion: 0.27
Nodes (11): ParcoursupDetailsModal(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers(), getLinksForFormation() (+3 more)

### Community 45 - "react-router-dom"
Cohesion: 0.12
Nodes (22): react-router-dom, AboutPage(), AuthLayout(), AuthTabs(), Blog(), BlogPost(), buildShareUrls(), estimateReadTime() (+14 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.14
Nodes (18): MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings(), AreaChart(), Badge() (+10 more)

### Community 47 - "HowItWorksPage.jsx"
Cohesion: 0.16
Nodes (13): classics, moderns, CTASection(), FiveSteps(), steps, ResultsSection(), stats, LoadingFallback() (+5 more)

### Community 48 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.16
Nodes (18): @babel/generator@^7.26.3, COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename, findJSXElementAtPosition(), generateCode(), generateSourceWithMap() (+10 more)

### Community 51 - "Switch"
Cohesion: 0.36
Nodes (6): AdaptiveQuestion(), ThemeSettings(), BugReportToggle(), RadioGroup, RadioGroupItem, Switch

### Community 52 - "metierRecommendationService.js"
Cohesion: 0.29
Nodes (5): DIM_LABELS, LIGHT_FIELDS, METIER_FIELDS, metierRecommendationService, userProfileService

### Community 53 - "HomePage.jsx"
Cohesion: 0.12
Nodes (21): CLEO_POSES, CleoMascot(), FAQHero(), ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage() (+13 more)

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 56 - "menubar.jsx"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 57 - "gtmTracking.js"
Cohesion: 0.21
Nodes (19): enqueue(), flushGtmQueue(), flushQueue(), getGtag(), hasAnalyticsConsent(), isBrowser(), _queue, safeNumber() (+11 more)

### Community 58 - "services/matchingAlgorithm.js"
Cohesion: 0.18
Nodes (19): applyCriteriaMultiplier(), calculateAdvancedMatching(), calculateConfidence(), calculateDemandScore(), calculateGrowthScore(), calculateHybridScore(), calculateRIASECScore(), calculateStabilityScore() (+11 more)

### Community 59 - "edit-mode-script.js"
Cohesion: 0.22
Nodes (17): ALLOWED_PARENT_ORIGINS, createDisabledTooltip(), disableEditMode(), enableEditMode(), findDisabledElementAtPoint(), findEditableElementAtPoint(), getParentOrigin(), handleDisabledElementHover() (+9 more)

### Community 60 - "EnhancedJobFilters.jsx"
Cohesion: 0.13
Nodes (16): FilterPanel(), CONTRACT_TYPES, ContractTypeFilter(), EXPERIENCE_LEVELS, ExperienceFilter(), LocationFilter(), normalize(), RemoteWorkFilter() (+8 more)

### Community 61 - "devDependencies"
Cohesion: 0.07
Nodes (29): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+21 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.27
Nodes (11): CompactPreview(), CVFormDataManager(), CVTemplateGallery(), FloatingActionBar(), AccordionSection(), MobileFormLayout(), PreviewToggle(), SectionManager() (+3 more)

### Community 63 - "geoService.js"
Cohesion: 0.73
Nodes (5): fromGeoApi(), fromGeoplateforme(), getJson(), isValid(), searchCommunes()

### Community 64 - "AdminEstablishmentDashboard.jsx"
Cohesion: 0.23
Nodes (9): AdminEstablishmentDashboard(), ConnectionActivityChart(), DashboardStats(), StatCard(), EstablishmentInfo(), InfoRow(), InscriptionGrowthChart(), COLORS (+1 more)

### Community 65 - "adminAuth.js"
Cohesion: 0.22
Nodes (15): ADMIN_EMAILS, createUserProfile(), getDashboardRoute(), getPermissionsByRole(), getRoleByEmail(), getRoleFromSupabaseUser(), guardPermission(), hasPermission() (+7 more)

### Community 66 - "BlogCacheService"
Cohesion: 0.19
Nodes (4): blogCache, BlogCacheService, CACHE_KEYS, TTL

### Community 67 - "MarcheTravailCard.jsx"
Cohesion: 0.36
Nodes (7): colorBar, colorBg, colorText, fmt(), MarcheTravailCard(), Stat(), tensionDisplay()

### Community 68 - "markdownUtils.jsx"
Cohesion: 0.60
Nodes (5): isTrustedHref(), mergeListLines(), parseBoldItalic(), parseInline(), renderMarkdown()

### Community 69 - "metierRecommendationService.js"
Cohesion: 0.35
Nodes (7): useMetierFeedback(), metierFeedbackService, loadCatalogue(), romeService, delay(), parseSupabaseError(), withRetry()

### Community 70 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 71 - "ChatInterface.jsx"
Cohesion: 0.16
Nodes (21): ChatInterface(), MessageBubble(), Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CleoAvatar(), ChoiceGroup() (+13 more)

### Community 72 - "ProfileResultsPage.jsx"
Cohesion: 0.24
Nodes (13): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, clearTestProgress(), computeProfile(), computeProfileCode() (+5 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "formation-finder/LocationFilter.jsx"
Cohesion: 0.70
Nodes (3): LocationFilter(), useGeolocation(), getCoordinatesFromLocation()

### Community 75 - "form.jsx"
Cohesion: 0.23
Nodes (10): @radix-ui/react-slot@^1.0.2, @radix-ui/react-slot, FormControl, FormDescription, FormFieldContext, FormItem, FormItemContext, FormLabel (+2 more)

### Community 76 - "ProtectedRoute.jsx"
Cohesion: 0.70
Nodes (3): ProtectedAdminRoute(), missingAccountStep(), ProtectedRoute()

### Community 77 - "validateSignupForm.js"
Cohesion: 0.24
Nodes (7): validateEmail(), validatePassword(), validatePhone(), validateRequired(), validateStep1(), validateStep2(), validateStep3()

### Community 78 - "MetierDetailPage.jsx"
Cohesion: 0.08
Nodes (34): JobMarketTrends(), SalaryComparisonChart(), SkillsRadarChart(), getJobFamily(), JOB_FAMILIES, TrainingsSection(), FeedbackStats(), FormationCard() (+26 more)

### Community 81 - "adaptiveTestLogic.js"
Cohesion: 0.22
Nodes (7): FINAL_CALIBRATION, INITIAL_QUESTIONS, SECTOR_SPECIFIC_QUESTIONS, calculateMatches(), matchesKeywords(), METIER_ENRICHED_DATA, ROME_DOMAINS

### Community 82 - "CleoProfileBuilder.jsx"
Cohesion: 0.36
Nodes (3): cleoResponseService, cleoService, ProfilingService

### Community 83 - "useAuth"
Cohesion: 0.09
Nodes (24): EnhancedSignupForm(), INTERESTS_LIST, SignupForm(), BlogCommentForm(), RGPDPreferences(), ProfileTest(), questionIcons, CompanyCard() (+16 more)

### Community 86 - "AdminGdprDocs.jsx"
Cohesion: 0.40
Nodes (5): AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS

### Community 87 - "DiplomaSearch.jsx"
Cohesion: 0.35
Nodes (7): DiplomaGoals(), DiplomaSearch(), DiplomaSelector(), DiplomaService, formatDiplomaLevel(), getDiplomaColor(), LEVELS_OPTIONS

### Community 88 - "JobDetailPage.jsx"
Cohesion: 0.10
Nodes (28): date-fns, RecentActivity(), PrepareInterviewButton(), JobDetailApplication(), JobDetailCompanyInfo(), COLOR_CLASSES, getSectionMeta(), isBulletLine() (+20 more)

### Community 89 - "HelpButton.jsx"
Cohesion: 0.43
Nodes (4): HELP_SECTIONS, HelpButton(), HelpIcon(), HelpTooltip()

### Community 91 - "notifications/NotificationBell.jsx"
Cohesion: 0.36
Nodes (4): NotificationBell(), NotificationsSystem(), PopoverContent, notificationService

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 93 - "package.json"
Cohesion: 0.05
Nodes (40): embla-carousel-react@^8.6.0, html2canvas@^1.4.1, query-string@^9.0.0, @radix-ui/react-aspect-ratio@^1.1.8, @radix-ui/react-checkbox@^1.0.4, @radix-ui/react-collapsible@^1.1.12, @radix-ui/react-context-menu@^2.2.16, @radix-ui/react-dialog@^1.1.15 (+32 more)

### Community 95 - "navigation-menu.jsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 97 - "MobileBottomNav.jsx"
Cohesion: 0.40
Nodes (5): EXPLORE_MENU, EXPLORE_PATHS, MobileBottomNav(), PROFILE_PATHS, startsWithAny()

### Community 98 - "chart.jsx"
Cohesion: 0.36
Nodes (8): ChartContainer, ChartContext, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload(), THEMES, useChart()

### Community 101 - "educationApi.js"
Cohesion: 0.31
Nodes (5): educationApi, normalizeLimitOffset(), normalizeSecteur(), toInt(), toStr()

### Community 103 - "MetiersExplorer.jsx"
Cohesion: 0.23
Nodes (9): fetchAllMetiers(), MetierCard(), MetiersExplorer(), DOMAIN_SALARY, EDU_MULT, formationToSlug(), metierToSlug(), slugify() (+1 more)

### Community 106 - "lucide-react"
Cohesion: 0.12
Nodes (19): AdaptiveTestInterface(), MetierLoadingSpinner(), DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel(), GROWTH_LABELS, MetierCard(), RIASEC_NAMES (+11 more)

### Community 110 - "PasswordGenerator.jsx"
Cohesion: 0.46
Nodes (4): PasswordGenerator(), copyToClipboard(), generateSecurePassword(), validatePassword()

### Community 112 - "empty.jsx"
Cohesion: 0.20
Nodes (10): class-variance-authority, Empty(), EmptyContent(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants, EmptyTitle() (+2 more)

### Community 113 - "BlogCarousel.jsx"
Cohesion: 0.47
Nodes (3): BlogCarousel(), ImageOptimizer(), faqBlogArticles

### Community 114 - "recharts"
Cohesion: 0.10
Nodes (16): recharts, COLORS, EstablishmentCharts(), mockActivityData, mockFormationData, mockGrowthData, COLORS, CleoAnalytics() (+8 more)

### Community 115 - "LearningPathPage.jsx"
Cohesion: 0.10
Nodes (21): LOCAL_ACTIVITY_CATALOG, ActivityPlayer(), CleoAvatar(), CleoVoiceStep(), FillBlank(), getDailyTip(), MatchingGame(), TIPS_BY_DOW (+13 more)

### Community 116 - "Dashboard.jsx"
Cohesion: 0.19
Nodes (9): Dashboard(), DashboardSidebar(), NotificationBell(), useNotifications(), useNavigation(), useSubscriptionAccess(), DashboardPage(), AuthDebug (+1 more)

### Community 118 - "storageService.js"
Cohesion: 0.53
Nodes (4): handleStorageError(), logStorageError(), parseStorageError(), storageService

### Community 119 - "serviceWorkerRegistration.js"
Cohesion: 0.53
Nodes (4): checkValidServiceWorker(), isLocalhost, register(), registerValidSW()

### Community 121 - "scoringAlgorithm.js"
Cohesion: 0.53
Nodes (4): applyBonuses(), applyDominantBonus(), calculateCosineSimilarity(), calculateFinalScore()

### Community 122 - "compilerOptions"
Cohesion: 0.40
Nodes (4): compilerOptions, baseUrl, paths, include

### Community 125 - "dimensions.js"
Cohesion: 0.50
Nodes (4): createEmptyVector(), DIMENSION_KEYS, DIMENSIONS, normalizeVector()

### Community 126 - "framer-motion"
Cohesion: 0.05
Nodes (14): framer-motion, ProfileSnapshot(), TestProgressBar(), SuggestedFormations(), ORBS, SCROLL_PALETTES, MarketTrends(), TrendCard() (+6 more)

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "SignupPage.jsx"
Cohesion: 0.11
Nodes (33): AccountGate(), BirthDateStep(), ConsentStep(), EnhancedSignupForm(), ImprovedSignupProgressBar(), SignupProgress(), GoogleIcon(), UnifiedSignupStep1() (+25 more)

### Community 132 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, eslint, lint, preview, seo:audit

### Community 135 - "eventTracker.js"
Cohesion: 0.31
Nodes (4): NotificationContext, EventTracker, NotificationService, WeeklyReportService

### Community 136 - "FormInput.jsx"
Cohesion: 0.80
Nodes (3): FormInput, LoginForm(), PasswordInput()

### Community 139 - "competenciesService.js"
Cohesion: 0.50
Nodes (3): competenciesService, HARD_SKILLS_DICT, SOFT_SKILLS_DICT

### Community 140 - "emailTemplates.js"
Cohesion: 0.67
Nodes (3): emailTemplates, escapeAttr(), escapeHtml()

### Community 143 - "TestFlowDebugger.jsx"
Cohesion: 0.83
Nodes (3): TestFlowDebugger(), incrementAction(), reinforceCareer()

### Community 145 - "RGPDCompliance.js"
Cohesion: 0.83
Nodes (3): getConsentRequirements(), isEUUser(), validateConsent()

### Community 146 - "PersonalizedPlanPage.jsx"
Cohesion: 0.05
Nodes (52): TopMatches(), EstablishmentStats(), StatCard(), ImageLoader(), EnhancedMetierCard(), formatSalaryLabel(), RomeBadge(), SalaryBadge() (+44 more)

### Community 150 - "web-vitals"
Cohesion: 0.67
Nodes (3): web-vitals@^4.2.4, web-vitals, reportWebVitals()

### Community 211 - "CleoWidget.jsx"
Cohesion: 0.17
Nodes (13): CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), ALL_FEATURES, FEATURES, PRICE_MODES (+5 more)

## Knowledge Gaps
- **67 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `Button`, `App.jsx`, `Input`, `Card`, `JobExplorer.jsx`, `cn`, `SelectContent`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `sidebar.jsx`, `lucide-react`, `establishmentService.js`, `FilterPanel.jsx`, `CVUploadSection.jsx`, `DialogContent`, `button.jsx`, `aiInterviewService.js`, `ActualitesDetailPage.jsx`, `AdaptiveTestResults.jsx`, `LyceeDetailPage.jsx`, `toaster.jsx`, `Separator`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `react-helmet-async`, `input-group.jsx`, `matchingUtils.js`, `TabsList`, `EstablishmentsTable.jsx`, `CookiePolicyPage.jsx`, `ContentManagementPage.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `LandingHeroPage.jsx`, `HowItWorksPage.jsx`, `securityService.js`, `Switch`, `HomePage.jsx`, `WidgetErrorBoundary`, `menubar.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `AdminEstablishmentDashboard.jsx`, `MarcheTravailCard.jsx`, `markdownUtils.jsx`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `formation-finder/LocationFilter.jsx`, `form.jsx`, `ProtectedRoute.jsx`, `MetierDetailPage.jsx`, `CleoProfileBuilder.jsx`, `useAuth`, `AdminGdprDocs.jsx`, `DiplomaSearch.jsx`, `JobDetailPage.jsx`, `HelpButton.jsx`, `notifications/NotificationBell.jsx`, `package.json`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `MobileBottomNav.jsx`, `chart.jsx`, `MetiersExplorer.jsx`, `lucide-react`, `PasswordGenerator.jsx`, `empty.jsx`, `BlogCarousel.jsx`, `recharts`, `LearningPathPage.jsx`, `Dashboard.jsx`, `framer-motion`, `SignupPage.jsx`, `eventTracker.js`, `FormInput.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `useEstablishmentAuth`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.271) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03418803418803419 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `customSupabaseClient.js`, `Button`, `App.jsx`, `react`, `Input`, `Card`, `JobExplorer.jsx`, `cn`, `SelectContent`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `sidebar.jsx`, `FilterPanel.jsx`, `CVUploadSection.jsx`, `DialogContent`, `button.jsx`, `aiInterviewService.js`, `ActualitesDetailPage.jsx`, `AdaptiveTestResults.jsx`, `LyceeDetailPage.jsx`, `toaster.jsx`, `Separator`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `react-helmet-async`, `matchingUtils.js`, `TabsList`, `EstablishmentsTable.jsx`, `CookiePolicyPage.jsx`, `ContentManagementPage.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `LandingHeroPage.jsx`, `HowItWorksPage.jsx`, `Switch`, `HomePage.jsx`, `WidgetErrorBoundary`, `menubar.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `AdminEstablishmentDashboard.jsx`, `MarcheTravailCard.jsx`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `formation-finder/LocationFilter.jsx`, `ProtectedRoute.jsx`, `MetierDetailPage.jsx`, `CleoProfileBuilder.jsx`, `useAuth`, `AdminGdprDocs.jsx`, `DiplomaSearch.jsx`, `JobDetailPage.jsx`, `HelpButton.jsx`, `notifications/NotificationBell.jsx`, `package.json`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `MobileBottomNav.jsx`, `MetiersExplorer.jsx`, `lucide-react`, `PasswordGenerator.jsx`, `BlogCarousel.jsx`, `recharts`, `LearningPathPage.jsx`, `Dashboard.jsx`, `framer-motion`, `SignupPage.jsx`, `FormInput.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `useEstablishmentAuth`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.07073386383731212 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `App.jsx`, `react`, `Input`, `Card`, `JobExplorer.jsx`, `cn`, `SelectContent`, `AnimatedItem`, `SectorFilterEnhanced.jsx`, `sidebar.jsx`, `lucide-react`, `FilterPanel.jsx`, `CVUploadSection.jsx`, `DialogContent`, `button.jsx`, `ActualitesDetailPage.jsx`, `AdaptiveTestResults.jsx`, `LyceeDetailPage.jsx`, `Separator`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `react-helmet-async`, `input-group.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `CookiePolicyPage.jsx`, `ContentManagementPage.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `HowItWorksPage.jsx`, `Switch`, `HomePage.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `AdminEstablishmentDashboard.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `formation-finder/LocationFilter.jsx`, `MetierDetailPage.jsx`, `CleoProfileBuilder.jsx`, `useAuth`, `JobDetailPage.jsx`, `notifications/NotificationBell.jsx`, `MetiersExplorer.jsx`, `ErrorBoundary`, `lucide-react`, `BlogCarousel.jsx`, `LearningPathPage.jsx`, `Dashboard.jsx`, `framer-motion`, `SignupPage.jsx`, `FormInput.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.036657681940700806 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06306306306306306 - nodes in this community are weakly interconnected._