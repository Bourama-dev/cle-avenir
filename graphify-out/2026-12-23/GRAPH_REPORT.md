# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 991 files · ~461,757 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3517 nodes · 14781 edges · 203 communities (130 shown, 73 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7c48118c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- Separator
- App.jsx
- sidebar.jsx
- Input
- Card
- careerMatching.js
- FormationDetailPage.jsx
- cn
- Label
- riasecMatchingAlgorithm.js
- AnimatedItem
- dependencies
- AdminDashboard.jsx
- SectorFilterEnhanced.jsx
- DialogContent
- Button
- useToast
- ScrollArea
- CVUploadSection.jsx
- ui/use-toast.js
- Header.jsx
- Badge
- aiInterviewService.js
- Progress
- ActualitesDetailPage.jsx
- EnhancedJobFilters.jsx
- LyceesPage.jsx
- toaster.jsx
- AnalyticsDashboard.jsx
- ui/use-toast.js
- MyDocumentsPage.jsx
- react-helmet-async
- establishmentService.js
- input-group.jsx
- EstablishmentsTable.jsx
- TabsList
- realDataServices.test.js
- install-missing-components.js
- EstablishmentsTable.jsx
- PrivacyPage.jsx
- card.jsx
- CVTemplate.jsx
- ProfilePage.jsx
- linkedData.js
- react-router-dom
- LandingHeroPage.jsx
- HowItWorksPage.jsx
- securityService.js
- selection-mode-script.js
- ast-utils.js
- ContentManagementPage.jsx
- DiplomaGoals.jsx
- HomePage.jsx
- components.json
- WidgetErrorBoundary
- EnhancedMetierCard.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- useDebounce
- devDependencies
- CVBuilderPage.jsx
- JobDetailPage.jsx
- JobExplorer.jsx
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- FAQPage.jsx
- metierRecommendationService.js
- FormationDetailsPanel.jsx
- ChatInterface.jsx
- TestPage.jsx
- metierScoringService.js
- cvFormDataService.js
- form.jsx
- AuthPage.jsx
- validateSignupForm.js
- FormationDetailPage.jsx
- bcryptjs
- adaptiveQuestions.js
- adaptiveTestLogic.js
- CVErrorBoundary
- employerSummary.js
- @dnd-kit/utilities@^3.2.2
- AlternanceFinder.jsx
- LyceeDetailPage.jsx
- job-explorer/JobCard.jsx
- utils.js
- contextualRecommendationService.js
- UserFilterComponent.jsx
- careerProfileEmbeddingsService.js
- package.json
- @radix-ui/react-accordion
- navigation-menu.jsx
- ImprovedSignupProgressBar.jsx
- MobileBottomNav.jsx
- chart.jsx
- UpgradePlan.jsx
- MarketTrends.jsx
- educationApi.js
- monitoringService.js
- @dnd-kit/sortable@^8.0.0
- @radix-ui/react-progress
- ErrorBoundary
- TestResultsPage.jsx
- @radix-ui/react-slider
- @radix-ui/react-toast
- jspdf
- PasswordGenerator.jsx
- tailwind-merge
- ActualitesPage.jsx
- BlogCarousel.jsx
- mammoth
- activityService.js
- CleoWidget.jsx
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- invokeEdge
- dimensions.js
- react
- invoiceService.js
- .sendEmail
- semanticMatchingErrorHandler.js
- SignupPage.jsx
- scripts
- @radix-ui/react-context-menu
- react-dom
- eventTracker.js
- constellationNodes.js
- useJobFilters.js
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- LearningPathPage.jsx
- TestFlowDebugger.jsx
- RGPDCompliance.js
- PersonalizedPlanPage.jsx
- GestionCookiesPage.jsx
- useEstablishmentAuth
- terser@^5.37.0
- web-vitals
- coverLetterTemplates.js
- expandedQuestions.js
- @vercel/analytics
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
- @vercel/speed-insights
- ResourcesPage.jsx
- CleoPreferencesModal.jsx
- CurrentPlanSection.jsx
- SortantsFormationCard.jsx
- carousel.jsx
- @supabase/supabase-js
- SettingsService.js
- auth/EnhancedSignupForm.jsx
- ResultsDisplay.jsx
- ResultsSection.jsx
- DynamicBackground.jsx
- PageTransition.jsx
- ThemeContext.jsx
- semanticSearchService.js
- query-string@^9.0.0
- @radix-ui/react-label

## God Nodes (most connected - your core abstractions)
1. `react` - 630 edges
2. `Button` - 585 edges
3. `lucide-react` - 466 edges
4. `cn()` - 394 edges
5. `Card` - 375 edges
6. `CardContent` - 334 edges
7. `useToast()` - 266 edges
8. `Badge()` - 260 edges
9. `customSupabaseClient` - 218 edges
10. `CardHeader` - 209 edges

## Surprising Connections (you probably didn't know these)
- `AdaptiveOrientationTest()` --calls--> `AdaptiveQuestion()`  [EXTRACTED]
  src/components/AdaptiveOrientationTest.jsx → src/components/AdaptiveQuestion.jsx
- `UserProfilePreview()` --calls--> `Card`  [EXTRACTED]
  src/components/adaptive-test/UserProfilePreview.jsx → src/components/ui/card.jsx
- `getImageUrl()` --calls--> `getPublicBlogImageUrl()`  [EXTRACTED]
  src/data/faqBlogArticles.js → src/utils/blogImages.js
- `fetchOnisepLycees()` --calls--> `invokeEdge()`  [EXTRACTED]
  src/services/onisepLyceeService.js → src/lib/edgeFunctions.js
- `ProfileEditor()` --calls--> `Button`  [EXTRACTED]
  src/components/dashboard/ProfileEditor.jsx → src/components/ui/button.jsx

## Import Cycles
- None detected.

## Communities (203 total, 73 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.04
Nodes (34): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+26 more)

### Community 1 - "Separator"
Cohesion: 0.07
Nodes (32): class-variance-authority, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, Field(), FieldContent(), FieldDescription() (+24 more)

### Community 2 - "App.jsx"
Cohesion: 0.05
Nodes (81): AboutPage, AccountPage, ActionPlanPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers, AdminSettingsPage, AdminWeightAuditPage (+73 more)

### Community 3 - "sidebar.jsx"
Cohesion: 0.10
Nodes (24): SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader (+16 more)

### Community 4 - "Input"
Cohesion: 0.14
Nodes (26): FormationForm(), OffreForm(), EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentForm(), ColorSettings(), GeneralSettings(), MaintenanceSettings() (+18 more)

### Community 5 - "Card"
Cohesion: 0.06
Nodes (86): recharts, AdminAnalytics(), AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS, AdminLaunchControl() (+78 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.06
Nodes (60): AdaptiveTestResults(), ResultsHeader(), fetchAllMetiers(), MetierCard(), MetiersExplorer(), RecommendedJobs(), ExploreMetiersPage(), quickMatchTest() (+52 more)

### Community 7 - "FormationDetailPage.jsx"
Cohesion: 0.13
Nodes (10): mockMetiers, formationService, getCachedMetier(), isCacheExpired(), setCachedMetier(), RIASEC_LEXICON, queueRequest(), RequestQueue (+2 more)

### Community 8 - "cn"
Cohesion: 0.06
Nodes (42): QuestionChoice(), EstablishmentMenu(), MenuItem(), BlogCard, Calendar(), CalendarDayButton(), ContextMenuCheckboxItem, ContextMenuContent (+34 more)

### Community 9 - "Label"
Cohesion: 0.14
Nodes (33): MetierForm(), EstablishmentFilters(), AdminTestsFilters(), LanguageSettings(), AlternanceFilters(), jobCategories, levels, locations (+25 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.07
Nodes (34): AdaptiveOrientationTest(), CAREERS, questions, generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains(), buildRawCareerVectorFromROME() (+26 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.13
Nodes (30): AudienceSection(), SEGMENTS, B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection(), HeroMapSection() (+22 more)

### Community 12 - "dependencies"
Cohesion: 0.04
Nodes (51): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0 (+43 more)

### Community 13 - "AdminDashboard.jsx"
Cohesion: 0.11
Nodes (26): CHECKLIST, AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard(), AdminDashboardLoader(), AdminDataRequests, AdminEstablishments (+18 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.13
Nodes (25): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem, AccordionTrigger (+17 more)

### Community 15 - "DialogContent"
Cohesion: 0.19
Nodes (25): ShareResults(), AdminGdprOps(), AdminOpsCenter(), EstablishmentModal(), UserManagement(), BugReportButton(), BugReportDialog(), CoverLetterTemplateGallery() (+17 more)

### Community 16 - "Button"
Cohesion: 0.06
Nodes (56): lucide-react, react-router-dom, EstablishmentLinkCard(), BlurredMetierCard(), CookieConsent(), CookieConsentBanner(), AICoachWidget(), AIInsightsWidget() (+48 more)

### Community 17 - "useToast"
Cohesion: 0.20
Nodes (34): EnhancedQuestionCard(), AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), AdminBlog(), AdminCompliance(), AdminLegalVersions() (+26 more)

### Community 18 - "ScrollArea"
Cohesion: 0.17
Nodes (16): AdminSidebar(), AVAILABLE_DISTANCES, AVAILABLE_LEVELS, AVAILABLE_SECTORS, AVAILABLE_TYPES, EnhancedFormationFilters(), EnhancedJobFilters(), SheetContent (+8 more)

### Community 19 - "CVUploadSection.jsx"
Cohesion: 0.05
Nodes (45): pdfjs-dist@^3.11.174, pdfjs-dist, CVImport(), EstablishmentLoginForm(), MetierErrorState(), CVUploadSection(), SetupGuide(), StripeProvider() (+37 more)

### Community 20 - "ui/use-toast.js"
Cohesion: 0.13
Nodes (13): Goals(), ProfileSummaryWidget(), OverviewSection(), StatsGrid(), CompanyCard(), SpontaneousApplicationFinder(), actionTypes, addToRemoveQueue() (+5 more)

### Community 21 - "Header.jsx"
Cohesion: 0.12
Nodes (30): date-fns, AdminTests(), AdminUsers(), AdminTestsDetailModal(), AdminTestsExport(), AdminTestsSummaryCards(), SummaryCard(), AdminTestsTable() (+22 more)

### Community 22 - "Badge"
Cohesion: 0.07
Nodes (38): ProfileSnapshot(), AdminLogs(), AdminSupport(), FeedbackStats(), FilterSummary(), FormationCard(), FormationCertification(), FormationOffres() (+30 more)

### Community 23 - "aiInterviewService.js"
Cohesion: 0.08
Nodes (19): InterviewResults(), scoreColor(), icons, InterviewSetup(), QUESTION_COUNTS, LiveInterview(), InterviewPage(), aiInterviewService (+11 more)

### Community 24 - "Progress"
Cohesion: 0.09
Nodes (23): AdaptiveTestInterface(), CareerCard(), CareerDetails(), TestProgressBar(), CleoProfileWidget(), DashboardOverview(), onActivate(), RIASEC_COLORS (+15 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.17
Nodes (20): ActualitesDetailPage, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard(), ArticleView(), buildKPIs(), CATEGORY_STYLES (+12 more)

### Community 26 - "EnhancedJobFilters.jsx"
Cohesion: 0.21
Nodes (12): AdaptiveQuestion(), ThemeSettings(), FilterPanel(), CONTRACT_TYPES, ContractTypeFilter(), EXPERIENCE_LEVELS, ExperienceFilter(), RemoteWorkFilter() (+4 more)

### Community 27 - "LyceesPage.jsx"
Cohesion: 0.13
Nodes (13): TYPE_BADGE, TYPE_ICON, TYPE_ICON_BG, FILIERES_PRO, SERIES_TECHNO, STATUT_FILTERS, TYPE_FILTERS, CACHE (+5 more)

### Community 28 - "toaster.jsx"
Cohesion: 0.19
Nodes (11): Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport, SafeToastProvider() (+3 more)

### Community 29 - "AnalyticsDashboard.jsx"
Cohesion: 0.16
Nodes (21): AnalyticsDashboard(), DetailedStatisticsPanel(), StatCard(), FilterBar(), SearchBar(), RecommendationList(), CareerExplorationTab(), CareerFamilyAnalysisTab() (+13 more)

### Community 30 - "ui/use-toast.js"
Cohesion: 0.40
Nodes (10): AdminDataRequests(), formatDate(), isLate(), formatDate(), PrivacyRequestForm(), isOpen(), PrivacyRequestService, REQUEST_STATUS (+2 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.08
Nodes (44): AdminEstablishmentDashboard(), ConnectionActivityChart(), DashboardStats(), StatCard(), EstablishmentInfo(), InfoRow(), InscriptionGrowthChart(), COLORS (+36 more)

### Community 32 - "react-helmet-async"
Cohesion: 0.26
Nodes (6): ConsentGatedAnalytics(), endDrag(), findScroller(), installDragScroll(), rootElement, consentManager

### Community 33 - "establishmentService.js"
Cohesion: 0.14
Nodes (8): EVENT_TYPES, METADATA_EXAMPLES, AuthCallback(), EDITABLE_FIELDS, ESTABLISHMENT_COLUMNS, normalizeEmails(), syncAuthorizedEmails(), EventLogger

### Community 34 - "input-group.jsx"
Cohesion: 0.28
Nodes (8): InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea()

### Community 35 - "EstablishmentsTable.jsx"
Cohesion: 0.28
Nodes (11): EtablissementsTab(), AdminEstablishments(), EstablishmentsTable(), Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink() (+3 more)

### Community 36 - "TabsList"
Cohesion: 0.11
Nodes (36): AdminSettings(), AuthorizedEmails(), EstablishmentEditForm(), ActivityCard(), CleoActivitySystem(), ContextPanel(), getStatus(), LearningRoadmap() (+28 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.12
Nodes (17): adaptiveTestQuestions, CURATED_ARTICLES, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, CATEGORIES, newsService, realBlogDataService (+9 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.05
Nodes (36): EDIT_MODE_STYLES, POPUP_STYLES, __dirname, __filename, inlineEditDevPlugin(), auditor, __dirname, DIST_DIR (+28 more)

### Community 39 - "EstablishmentsTable.jsx"
Cohesion: 0.16
Nodes (10): ActionButton(), TestCompletionIndicator(), AdminBadge(), AdminButton(), BadgesWidget(), SocialMediaShare(), TooltipContent, socialMediaService (+2 more)

### Community 40 - "PrivacyPage.jsx"
Cohesion: 0.15
Nodes (18): CookiePreferences(), DynamicLegalContent(), LegalLayout(), navItems, useLegalDocument(), ConditionsGeneralesPage(), CookiePolicyPage(), PolitiqueConfidentialitePage() (+10 more)

### Community 41 - "card.jsx"
Cohesion: 0.15
Nodes (18): UserProfilePreview(), CleoUpgradePrompt(), DataDeletionRequest(), JobCard(), CardDescription, CardFooter, MagneticButton(), ContactPage() (+10 more)

### Community 42 - "CVTemplate.jsx"
Cohesion: 0.24
Nodes (15): CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2(), CVTemplate3(), CVTemplate4(), CVTemplate5() (+7 more)

### Community 43 - "ProfilePage.jsx"
Cohesion: 0.12
Nodes (24): STATUS_ICONS, statuses, EDUCATION_LEVELS, INTEREST_OPTIONS, normalizeEducationLevel(), normalizeInterests(), normalizeStatus(), OLD_INTERESTS (+16 more)

### Community 44 - "linkedData.js"
Cohesion: 0.27
Nodes (11): ParcoursupDetailsModal(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers(), getLinksForFormation() (+3 more)

### Community 45 - "react-router-dom"
Cohesion: 0.12
Nodes (20): AboutPage(), Blog(), BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Breadcrumbs(), routeNameMap (+12 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.12
Nodes (20): LandingHeroPage, MaintenancePage, MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings() (+12 more)

### Community 47 - "HowItWorksPage.jsx"
Cohesion: 0.21
Nodes (11): classics, moderns, CTASection(), FiveSteps(), steps, WhyChooseSection(), LoadingFallback(), ComparisonSection (+3 more)

### Community 48 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.10
Nodes (24): @babel/generator@^7.26.3, __dirname, __filename, selectionModePlugin(), COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename (+16 more)

### Community 51 - "ContentManagementPage.jsx"
Cohesion: 0.21
Nodes (11): ALLOWED_TYPES, BlogForm(), ALLOWED_IMAGE_TYPES, BLOG_CATEGORIES, BlogSection(), ContentManagementPage(), EMPTY_FORM, LEGAL_DEFAULTS (+3 more)

### Community 52 - "DiplomaGoals.jsx"
Cohesion: 0.35
Nodes (7): DiplomaGoals(), DiplomaSearch(), DiplomaSelector(), DiplomaService, formatDiplomaLevel(), getDiplomaColor(), LEVELS_OPTIONS

### Community 53 - "HomePage.jsx"
Cohesion: 0.12
Nodes (21): CLEO_POSES, CleoMascot(), FAQHero(), ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage() (+13 more)

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 56 - "EnhancedMetierCard.jsx"
Cohesion: 0.22
Nodes (14): TopMatches(), EnhancedMetierCard(), formatSalaryLabel(), RomeBadge(), SalaryBadge(), SectorBadge(), getMetierIconConfig(), MetierCardIcon() (+6 more)

### Community 57 - "gtmTracking.js"
Cohesion: 0.21
Nodes (19): enqueue(), flushGtmQueue(), flushQueue(), getGtag(), hasAnalyticsConsent(), isBrowser(), _queue, safeNumber() (+11 more)

### Community 58 - "services/matchingAlgorithm.js"
Cohesion: 0.18
Nodes (19): applyCriteriaMultiplier(), calculateAdvancedMatching(), calculateConfidence(), calculateDemandScore(), calculateGrowthScore(), calculateHybridScore(), calculateRIASECScore(), calculateStabilityScore() (+11 more)

### Community 59 - "edit-mode-script.js"
Cohesion: 0.22
Nodes (17): ALLOWED_PARENT_ORIGINS, createDisabledTooltip(), disableEditMode(), enableEditMode(), findDisabledElementAtPoint(), findEditableElementAtPoint(), getParentOrigin(), handleDisabledElementHover() (+9 more)

### Community 60 - "useDebounce"
Cohesion: 0.14
Nodes (14): LocationFilter(), normalize(), CityAutocomplete(), EstablishmentSearch(), InstitutionSearch(), InstitutionSearchSplit(), useDebounce(), fromGeoApi() (+6 more)

### Community 61 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+25 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.26
Nodes (11): CompactPreview(), CVFormDataManager(), CVTemplateGallery(), FloatingActionBar(), AccordionSection(), MobileFormLayout(), PreviewToggle(), SectionManager() (+3 more)

### Community 63 - "JobDetailPage.jsx"
Cohesion: 0.08
Nodes (36): getJobFamily(), JOB_FAMILIES, TrainingsSection(), PrepareInterviewButton(), JobDetailApplication(), JobDetailCompanyInfo(), COLOR_CLASSES, getSectionMeta() (+28 more)

### Community 64 - "JobExplorer.jsx"
Cohesion: 0.22
Nodes (15): CompanySectorFilter(), SECTORS, JobCardSkeleton(), Pagination(), ResultsSummary(), ALL_SECTOR_ROMES, AlternanceJobCard(), AlternanceTab() (+7 more)

### Community 65 - "adminAuth.js"
Cohesion: 0.22
Nodes (15): ADMIN_EMAILS, createUserProfile(), getDashboardRoute(), getPermissionsByRole(), getRoleByEmail(), getRoleFromSupabaseUser(), guardPermission(), hasPermission() (+7 more)

### Community 66 - "BlogCacheService"
Cohesion: 0.19
Nodes (4): blogCache, BlogCacheService, CACHE_KEYS, TTL

### Community 67 - "MarcheTravailCard.jsx"
Cohesion: 0.36
Nodes (7): colorBar, colorBg, colorText, fmt(), MarcheTravailCard(), Stat(), tensionDisplay()

### Community 68 - "FAQPage.jsx"
Cohesion: 0.25
Nodes (5): categories, FAQCategories(), FAQSearch(), faqData, FAQPage()

### Community 69 - "metierRecommendationService.js"
Cohesion: 0.18
Nodes (12): useMetierFeedback(), metierFeedbackService, DIM_LABELS, LIGHT_FIELDS, loadCatalogue(), METIER_FIELDS, metierRecommendationService, romeService (+4 more)

### Community 70 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 71 - "ChatInterface.jsx"
Cohesion: 0.12
Nodes (27): framer-motion, ChatInterface(), MessageBubble(), Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CleoAvatar() (+19 more)

### Community 72 - "TestPage.jsx"
Cohesion: 0.24
Nodes (13): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, clearTestProgress(), computeProfile(), computeProfileCode() (+5 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "cvFormDataService.js"
Cohesion: 0.33
Nodes (5): uuid@^14.0.1, uuid, cvFormDataService, cvSaveService, isValidUUID()

### Community 75 - "form.jsx"
Cohesion: 0.13
Nodes (16): @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator() (+8 more)

### Community 76 - "AuthPage.jsx"
Cohesion: 0.44
Nodes (5): AuthLayout(), AuthTabs(), LoginForm(), AuthPage(), authStyles

### Community 77 - "validateSignupForm.js"
Cohesion: 0.24
Nodes (7): validateEmail(), validatePassword(), validatePhone(), validateRequired(), validateStep1(), validateStep2(), validateStep3()

### Community 78 - "FormationDetailPage.jsx"
Cohesion: 0.42
Nodes (8): formationDetailSEO(), FormationCertification, FormationDebouches, FormationDetailPage(), FormationOffres, FormationProgramme, FormationStatistiques, SectionSkeleton()

### Community 80 - "adaptiveQuestions.js"
Cohesion: 0.29
Nodes (5): adaptiveQuestionPool, OPTIONS, adaptiveTestEngine, CATEGORIES, TestPhases

### Community 81 - "adaptiveTestLogic.js"
Cohesion: 0.22
Nodes (7): FINAL_CALIBRATION, INITIAL_QUESTIONS, SECTOR_SPECIFIC_QUESTIONS, calculateMatches(), matchesKeywords(), METIER_ENRICHED_DATA, ROME_DOMAINS

### Community 84 - "employerSummary.js"
Cohesion: 0.22
Nodes (15): CompanyCard(), hiringLabel(), EmployerInfo(), EmployerLogo(), departmentOf(), EmployerTile(), FeaturedEmployers(), bySiren (+7 more)

### Community 87 - "LyceeDetailPage.jsx"
Cohesion: 0.18
Nodes (14): CATEGORY_STYLES, classifyFormation(), cleanFormationLabel(), detectFilieresFromText(), FORMATION_CATEGORIES, InfoRow(), LyceeDetailPage(), SECTEUR_KEYWORDS (+6 more)

### Community 88 - "job-explorer/JobCard.jsx"
Cohesion: 0.60
Nodes (4): ContractBadge(), ExperienceBadge(), SectorBadge(), getJobIcon()

### Community 89 - "utils.js"
Cohesion: 0.16
Nodes (12): HELP_SECTIONS, EstablishmentStats(), StatCard(), CleoModeSelector(), modes, ImageLoader(), HelpButton(), HelpIcon() (+4 more)

### Community 91 - "UserFilterComponent.jsx"
Cohesion: 0.24
Nodes (12): UserFilterComponent(), NotificationsSystem(), Command, CommandDialog(), CommandEmpty, CommandGroup, CommandInput, CommandItem (+4 more)

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 93 - "package.json"
Cohesion: 0.05
Nodes (40): embla-carousel-react@^8.6.0, input-otp@^1.4.2, @radix-ui/react-alert-dialog@^1.0.5, @radix-ui/react-checkbox@^1.0.4, @radix-ui/react-collapsible@^1.1.12, @radix-ui/react-dialog@^1.1.15, @radix-ui/react-dropdown-menu@^2.0.5, @radix-ui/react-hover-card@^1.1.15 (+32 more)

### Community 95 - "navigation-menu.jsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 96 - "ImprovedSignupProgressBar.jsx"
Cohesion: 0.43
Nodes (3): ImprovedSignupProgressBar(), StepIndicatorCircle(), SIGNUP_STEPS

### Community 97 - "MobileBottomNav.jsx"
Cohesion: 0.40
Nodes (5): EXPLORE_MENU, EXPLORE_PATHS, MobileBottomNav(), PROFILE_PATHS, startsWithAny()

### Community 98 - "chart.jsx"
Cohesion: 0.36
Nodes (8): ChartContainer, ChartContext, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload(), THEMES, useChart()

### Community 101 - "educationApi.js"
Cohesion: 0.31
Nodes (5): educationApi, normalizeLimitOffset(), normalizeSecteur(), toInt(), toStr()

### Community 106 - "TestResultsPage.jsx"
Cohesion: 0.20
Nodes (12): DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel(), GROWTH_LABELS, MetierCard(), RIASEC_NAMES, ScoreBar(), MetierFilterPanel() (+4 more)

### Community 110 - "PasswordGenerator.jsx"
Cohesion: 0.46
Nodes (4): PasswordGenerator(), copyToClipboard(), generateSecurePassword(), validatePassword()

### Community 112 - "ActualitesPage.jsx"
Cohesion: 0.11
Nodes (14): react-helmet-async, ActualitesPage, App(), EnhancedTestPage, MetaTags(), RouteTitles(), TITLES, StructuredData() (+6 more)

### Community 113 - "BlogCarousel.jsx"
Cohesion: 0.36
Nodes (4): BlogCarousel(), ImageOptimizer(), faqBlogArticles, getImageUrl()

### Community 115 - "activityService.js"
Cohesion: 0.21
Nodes (10): LOCAL_ACTIVITY_CATALOG, DIMENSION_LABELS, DOMAIN_TO_SKILL_TAGS, learningPathService, RIASEC_SKILL_MAP, localActivityProgress, readAll(), storageKey() (+2 more)

### Community 116 - "CleoWidget.jsx"
Cohesion: 0.09
Nodes (26): CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), Dashboard(), DashboardSidebar(), NotificationBell() (+18 more)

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

### Community 124 - "invokeEdge"
Cohesion: 0.36
Nodes (7): matchesKeywords(), norm(), useAlternanceSearch(), useCompanySearch(), invokeEdge(), wait(), getFormationById()

### Community 125 - "dimensions.js"
Cohesion: 0.50
Nodes (4): createEmptyVector(), DIMENSION_KEYS, DIMENSIONS, normalizeVector()

### Community 126 - "react"
Cohesion: 0.05
Nodes (9): react, BlurredMatches(), UnlockCTA(), PasswordInput(), BlogLoadingState(), SkeletonBlogCard(), steps, VIDEOS (+1 more)

### Community 128 - ".sendEmail"
Cohesion: 0.18
Nodes (10): TextReveal(), FAQ(), INCLUDED, PlansPage(), RoadmapPage(), EMAIL_TYPES, EmailService, isEmail() (+2 more)

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "SignupPage.jsx"
Cohesion: 0.08
Nodes (43): AccountGate(), BirthDateStep(), ConsentStep(), TermsStep(), ProtectedAdminRoute(), EnhancedSignupForm(), SignupProgress(), steps (+35 more)

### Community 132 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, eslint, lint, preview, seo:audit

### Community 135 - "eventTracker.js"
Cohesion: 0.31
Nodes (4): NotificationContext, EventTracker, NotificationService, WeeklyReportService

### Community 136 - "constellationNodes.js"
Cohesion: 0.24
Nodes (6): constellationNodes, formationLabels, formationNodes, metierNodes, jobsDatabase, TRAIT_MAPPING

### Community 137 - "useJobFilters.js"
Cohesion: 0.22
Nodes (10): LocationFilter(), useGeolocation(), DEFAULT_FILTERS, loadSavedFilters(), useJobFilters(), calculateDistance(), deg2rad(), filterFormationsByLocation() (+2 more)

### Community 139 - "competenciesService.js"
Cohesion: 0.50
Nodes (3): competenciesService, HARD_SKILLS_DICT, SOFT_SKILLS_DICT

### Community 140 - "emailTemplates.js"
Cohesion: 0.67
Nodes (3): emailTemplates, escapeAttr(), escapeHtml()

### Community 142 - "LearningPathPage.jsx"
Cohesion: 0.31
Nodes (10): ActivityCard(), ActivityPlayer(), CleoAvatar(), CleoVoiceStep(), FillBlank(), getDailyTip(), LearningPathPage(), MatchingGame() (+2 more)

### Community 143 - "TestFlowDebugger.jsx"
Cohesion: 0.43
Nodes (4): TestFlowDebugger(), getCareerStats(), incrementAction(), reinforceCareer()

### Community 145 - "RGPDCompliance.js"
Cohesion: 0.83
Nodes (3): getConsentRequirements(), isEUUser(), validateConsent()

### Community 146 - "PersonalizedPlanPage.jsx"
Cohesion: 0.05
Nodes (50): MetierLoadingSpinner(), FormationPathSection(), Title(), ProgressionSection(), SUBTITLES, ACTION_BASE, buildSublabel(), getActionsForStatus() (+42 more)

### Community 150 - "web-vitals"
Cohesion: 0.67
Nodes (3): web-vitals@^4.2.4, web-vitals, reportWebVitals()

### Community 187 - "ResourcesPage.jsx"
Cohesion: 0.33
Nodes (8): PartnershipPage(), norm(), RESOURCES, ResourcesPage(), safeStr(), trackEvent(), TrackingService, trackPageView()

### Community 188 - "CleoPreferencesModal.jsx"
Cohesion: 0.43
Nodes (7): CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences(), SectionTitle(), ToggleRow()

### Community 189 - "CurrentPlanSection.jsx"
Cohesion: 0.32
Nodes (3): CurrentPlanContent(), CurrentPlanSection(), SubscriptionErrorBoundary

### Community 190 - "SortantsFormationCard.jsx"
Cohesion: 0.36
Nodes (7): colorBar, colorBg, colorText, fmtN(), fmtPct(), rateColor(), SortantsFormationCard()

### Community 191 - "carousel.jsx"
Cohesion: 0.39
Nodes (7): Carousel, CarouselContent, CarouselContext, CarouselItem, CarouselNext, CarouselPrevious, useCarousel()

### Community 197 - "SettingsService.js"
Cohesion: 0.38
Nodes (4): AuditLoggingService, DEFAULT_SETTINGS, SettingsService, SettingsValidator

### Community 198 - "auth/EnhancedSignupForm.jsx"
Cohesion: 0.47
Nodes (3): EnhancedSignupForm(), INTERESTS_LIST, SignupForm()

### Community 203 - "ResultsDisplay.jsx"
Cohesion: 0.60
Nodes (5): getScoreBg(), getScoreColor(), InfoCard(), ResultsDisplay(), ScoreCard()

### Community 205 - "ResultsSection.jsx"
Cohesion: 0.60
Nodes (3): ResultsSection(), stats, Counter()

### Community 212 - "DynamicBackground.jsx"
Cohesion: 0.50
Nodes (3): DynamicBackground(), ORBS, SCROLL_PALETTES

### Community 213 - "PageTransition.jsx"
Cohesion: 0.50
Nodes (3): PageTransition(), reducedVariants, variants

## Knowledge Gaps
- **73 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `Separator`, `App.jsx`, `sidebar.jsx`, `Input`, `Card`, `careerMatching.js`, `cn`, `Label`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `DialogContent`, `Button`, `useToast`, `ScrollArea`, `CVUploadSection.jsx`, `ui/use-toast.js`, `Header.jsx`, `Badge`, `aiInterviewService.js`, `Progress`, `ActualitesDetailPage.jsx`, `EnhancedJobFilters.jsx`, `LyceesPage.jsx`, `toaster.jsx`, `AnalyticsDashboard.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `react-helmet-async`, `establishmentService.js`, `input-group.jsx`, `EstablishmentsTable.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PrivacyPage.jsx`, `card.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `LandingHeroPage.jsx`, `HowItWorksPage.jsx`, `securityService.js`, `ContentManagementPage.jsx`, `DiplomaGoals.jsx`, `HomePage.jsx`, `WidgetErrorBoundary`, `EnhancedMetierCard.jsx`, `useDebounce`, `CVBuilderPage.jsx`, `JobDetailPage.jsx`, `JobExplorer.jsx`, `MarcheTravailCard.jsx`, `FAQPage.jsx`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `TestPage.jsx`, `form.jsx`, `AuthPage.jsx`, `FormationDetailPage.jsx`, `CVErrorBoundary`, `AdminAccessCard.jsx`, `employerSummary.js`, `AlternanceFinder.jsx`, `LyceeDetailPage.jsx`, `job-explorer/JobCard.jsx`, `utils.js`, `UserFilterComponent.jsx`, `package.json`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `MobileBottomNav.jsx`, `chart.jsx`, `UpgradePlan.jsx`, `MarketTrends.jsx`, `TestResultsPage.jsx`, `PasswordGenerator.jsx`, `ActualitesPage.jsx`, `BlogCarousel.jsx`, `CleoWidget.jsx`, `invokeEdge`, `.sendEmail`, `SignupPage.jsx`, `eventTracker.js`, `useJobFilters.js`, `LearningPathPage.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `GestionCookiesPage.jsx`, `useEstablishmentAuth`, `ResourcesPage.jsx`, `CleoPreferencesModal.jsx`, `CurrentPlanSection.jsx`, `SortantsFormationCard.jsx`, `carousel.jsx`, `auth/EnhancedSignupForm.jsx`, `ResultsDisplay.jsx`, `ResultsSection.jsx`, `DynamicBackground.jsx`, `PageTransition.jsx`, `ThemeContext.jsx`?**
  _High betweenness centrality (0.245) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03669467787114846 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `customSupabaseClient.js`, `sidebar.jsx`, `Input`, `Card`, `careerMatching.js`, `cn`, `Label`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `DialogContent`, `useToast`, `ScrollArea`, `CVUploadSection.jsx`, `ui/use-toast.js`, `Header.jsx`, `Badge`, `aiInterviewService.js`, `Progress`, `ActualitesDetailPage.jsx`, `EnhancedJobFilters.jsx`, `LyceesPage.jsx`, `toaster.jsx`, `AnalyticsDashboard.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `establishmentService.js`, `EstablishmentsTable.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PrivacyPage.jsx`, `card.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `LandingHeroPage.jsx`, `HowItWorksPage.jsx`, `ContentManagementPage.jsx`, `DiplomaGoals.jsx`, `HomePage.jsx`, `WidgetErrorBoundary`, `EnhancedMetierCard.jsx`, `useDebounce`, `CVBuilderPage.jsx`, `JobDetailPage.jsx`, `JobExplorer.jsx`, `MarcheTravailCard.jsx`, `FAQPage.jsx`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `TestPage.jsx`, `form.jsx`, `AuthPage.jsx`, `FormationDetailPage.jsx`, `CVErrorBoundary`, `AdminAccessCard.jsx`, `employerSummary.js`, `AlternanceFinder.jsx`, `LyceeDetailPage.jsx`, `job-explorer/JobCard.jsx`, `utils.js`, `UserFilterComponent.jsx`, `package.json`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `MobileBottomNav.jsx`, `MarketTrends.jsx`, `TestResultsPage.jsx`, `PasswordGenerator.jsx`, `ActualitesPage.jsx`, `BlogCarousel.jsx`, `CleoWidget.jsx`, `react`, `.sendEmail`, `SignupPage.jsx`, `useJobFilters.js`, `LearningPathPage.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `useEstablishmentAuth`, `ResourcesPage.jsx`, `CleoPreferencesModal.jsx`, `CurrentPlanSection.jsx`, `SortantsFormationCard.jsx`, `carousel.jsx`, `auth/EnhancedSignupForm.jsx`, `ResultsDisplay.jsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `Separator` be split into smaller, more focused modules?**
  _Cohesion score 0.07357357357357357 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `Separator`, `sidebar.jsx`, `Input`, `Card`, `Label`, `SectorFilterEnhanced.jsx`, `DialogContent`, `Button`, `useToast`, `ScrollArea`, `CVUploadSection.jsx`, `ui/use-toast.js`, `Header.jsx`, `Badge`, `Progress`, `EnhancedJobFilters.jsx`, `toaster.jsx`, `MyDocumentsPage.jsx`, `input-group.jsx`, `EstablishmentsTable.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `card.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `react-router-dom`, `ContentManagementPage.jsx`, `DiplomaGoals.jsx`, `EnhancedMetierCard.jsx`, `useDebounce`, `CVBuilderPage.jsx`, `JobDetailPage.jsx`, `ChatInterface.jsx`, `form.jsx`, `AuthPage.jsx`, `FormationDetailPage.jsx`, `utils.js`, `UserFilterComponent.jsx`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `MobileBottomNav.jsx`, `chart.jsx`, `BlogCarousel.jsx`, `CleoWidget.jsx`, `react`, `LearningPathPage.jsx`, `CleoPreferencesModal.jsx`, `carousel.jsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04623803009575923 - nodes in this community are weakly interconnected._
- **Should `sidebar.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09538461538461539 - nodes in this community are weakly interconnected._