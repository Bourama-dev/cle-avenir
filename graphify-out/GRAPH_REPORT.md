# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 986 files · ~459,913 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3484 nodes · 14674 edges · 193 communities (128 shown, 65 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `042c43cb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- Card
- App.jsx
- react
- AlternanceFinder.jsx
- JobDetailPage.jsx
- careerMatching.js
- dependencies
- cn
- SelectContent
- riasecMatchingAlgorithm.js
- AnimatedItem
- package.json
- AdminDashboard.jsx
- SectorFilterEnhanced.jsx
- JobExplorer.jsx
- LearningPathPage.jsx
- EnhancedMetierCard.jsx
- PersonalizedPlanPage.jsx
- Label
- CardDescription
- DialogContent
- Button
- InterviewPage.jsx
- useAuth
- ActualitesDetailPage.jsx
- SignupFormValidation.js
- LyceesPage.jsx
- toaster.jsx
- Separator
- useToast
- MyDocumentsPage.jsx
- ContentManagementPage.jsx
- RecommendationsPage.jsx
- CleoSidebar.jsx
- matchingUtils.js
- TabsList
- realDataServices.test.js
- install-missing-components.js
- EstablishmentsTable.jsx
- PageHelmet
- vite.config.js
- CVTemplate.jsx
- Input
- linkedData.js
- MetiersExplorer.jsx
- LandingHeroPage.jsx
- auth/EnhancedSignupForm.jsx
- securityService.js
- selection-mode-script.js
- ast-utils.js
- NotificationCenter.jsx
- FAQPage.jsx
- HomePage.jsx
- components.json
- providerConfig.jsx
- ProfileTest.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- EnhancedJobFilters.jsx
- devDependencies
- CVBuilderPage.jsx
- notifications/NotificationBell.jsx
- ActualitesPage.jsx
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- MetierMatcher.jsx
- metierRecommendationService.js
- FormationDetailsPanel.jsx
- ChatInterface.jsx
- ProfileResultsPage.jsx
- metierScoringService.js
- geoService.js
- form.jsx
- emailService.js
- validateSignupForm.js
- SortantsFormationCard.jsx
- useJobFilters.js
- contextualRecommendationService.js
- adaptiveTestLogic.js
- MetierDetailPage.jsx
- CardTitle
- cvParserService.js
- framer-motion
- utils.js
- JobDetailDescription.jsx
- JobDetailHero.jsx
- constellationNodes.js
- UserFilterComponent.jsx
- careerProfileEmbeddingsService.js
- @radix-ui/react-collapsible
- employerSummary.js
- navigation-menu.jsx
- ImprovedSignupProgressBar.jsx
- UpgradePlan.jsx
- chart.jsx
- input-group.jsx
- ResourcesPage.jsx
- educationApi.js
- monitoringService.js
- dashboard/EstablishmentStats.jsx
- cmdk
- ErrorBoundary
- TestResultsPage.jsx
- input-otp@^1.4.2
- @radix-ui/react-label
- LyceeDetailPage.jsx
- PasswordGenerator.jsx
- carousel.jsx
- empty.jsx
- BlogCarousel.jsx
- HelpButton.jsx
- AdminGdprDocs.jsx
- react-router-dom
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- invokeEdge
- dimensions.js
- DashboardOverview.jsx
- invoiceService.js
- @radix-ui/react-tooltip
- semanticMatchingErrorHandler.js
- ResultsDisplay.jsx
- scripts
- SubscriptionErrorBoundary
- FeaturedEmployers.jsx
- eventTracker.js
- AuthPage.jsx
- @sentry/react
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- CleoPreferencesModal.jsx
- @stripe/stripe-js@^2.4.0
- RGPDCompliance.js
- planService.js
- vaul@^1.1.2
- DynamicBackground.jsx
- PageTransition.jsx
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
- bcryptjs
- @dnd-kit/core@^6.1.0
- jspdf
- @radix-ui/react-checkbox
- @stripe/react-stripe-js@^2.3.1
- tailwind-merge
- CleoWidget.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 631 edges
2. `Button` - 585 edges
3. `lucide-react` - 467 edges
4. `cn()` - 394 edges
5. `Card` - 377 edges
6. `CardContent` - 336 edges
7. `useToast()` - 266 edges
8. `Badge()` - 260 edges
9. `customSupabaseClient` - 216 edges
10. `CardHeader` - 209 edges

## Surprising Connections (you probably didn't know these)
- `UserProfilePreview()` --calls--> `Card`  [EXTRACTED]
  src/components/adaptive-test/UserProfilePreview.jsx → src/components/ui/card.jsx
- `AdaptiveOrientationTest()` --calls--> `AdaptiveQuestion()`  [EXTRACTED]
  src/components/AdaptiveOrientationTest.jsx → src/components/AdaptiveQuestion.jsx
- `AdaptiveTestPage()` --calls--> `AdaptiveTestInterface()`  [EXTRACTED]
  src/pages/AdaptiveTestPage.jsx → src/components/adaptive-test/AdaptiveTestInterface.jsx
- `BreadcrumbEllipsis()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/breadcrumb.jsx → src/lib/utils.js
- `BreadcrumbSeparator()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/breadcrumb.jsx → src/lib/utils.js

## Import Cycles
- None detected.

## Communities (193 total, 65 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.03
Nodes (38): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+30 more)

### Community 1 - "Card"
Cohesion: 0.06
Nodes (78): recharts, EstablishmentLinkCard(), AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminMonitoring(), AdminOverview(), AdminSettings() (+70 more)

### Community 2 - "App.jsx"
Cohesion: 0.04
Nodes (89): AboutPage, AccountPage, ActionPlanPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers, AdminSettingsPage, AdminWeightAuditPage (+81 more)

### Community 3 - "react"
Cohesion: 0.05
Nodes (8): react, BlogLoadingState(), SkeletonBlogCard(), MarketTrends(), TrendCard(), steps, ThemeContext, DEFAULT_FILTERS

### Community 4 - "AlternanceFinder.jsx"
Cohesion: 0.35
Nodes (6): AlternanceCard(), AlternanceFinder(), LocationFilter(), Slider, useGeolocation(), getCoordinatesFromLocation()

### Community 5 - "JobDetailPage.jsx"
Cohesion: 0.10
Nodes (33): getJobFamily(), JOB_FAMILIES, TrainingsSection(), ImageLoader(), formationDetailSEO(), jobDetailSEO(), Skeleton(), SkeletonRow() (+25 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.09
Nodes (47): AdaptiveTestResults(), ResultsHeader(), quickMatchTest(), testCareerMatching(), buildReasons(), cacheGet(), cacheSet(), clamp01() (+39 more)

### Community 7 - "dependencies"
Cohesion: 0.04
Nodes (51): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, clsx@^2.1.1, date-fns@^4.1.0, @dnd-kit/sortable@^8.0.0, embla-carousel-react@^8.6.0 (+43 more)

### Community 8 - "cn"
Cohesion: 0.04
Nodes (63): QuestionChoice(), EstablishmentMenu(), MenuItem(), CleoModeSelector(), modes, Calendar(), CalendarDayButton(), ContextMenuCheckboxItem (+55 more)

### Community 9 - "SelectContent"
Cohesion: 0.08
Nodes (52): AdminDataRequests(), formatDate(), isLate(), EstablishmentFilters(), AdminTestsFilters(), LanguageSettings(), AlternanceFilters(), jobCategories (+44 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.11
Nodes (26): generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains(), buildRawCareerVectorFromROME(), scoreROME(), DOMAIN_MAPPINGS, getDomainById() (+18 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.10
Nodes (39): AudienceSection(), SEGMENTS, B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection(), HeroMapSection() (+31 more)

### Community 12 - "package.json"
Cohesion: 0.05
Nodes (42): @dnd-kit/utilities@^3.2.2, @emailjs/browser@^3.12.1, html2canvas@^1.4.1, @radix-ui/react-accordion@^1.2.2, @radix-ui/react-alert-dialog@^1.0.5, @radix-ui/react-dialog@^1.1.15, @radix-ui/react-dropdown-menu@^2.0.5, @radix-ui/react-hover-card@^1.1.15 (+34 more)

### Community 13 - "AdminDashboard.jsx"
Cohesion: 0.12
Nodes (27): AdminSidebar(), AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard(), AdminDashboardLoader(), AdminDataRequests, AdminEstablishments (+19 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.16
Nodes (21): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), FormationFilters(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem (+13 more)

### Community 15 - "JobExplorer.jsx"
Cohesion: 0.22
Nodes (14): CompanySectorFilter(), SECTORS, JobCardSkeleton(), Pagination(), ResultsSummary(), ALL_SECTOR_ROMES, AlternanceTab(), CompaniesTab() (+6 more)

### Community 16 - "LearningPathPage.jsx"
Cohesion: 0.09
Nodes (23): LOCAL_ACTIVITY_CATALOG, ActivityCard(), ActivityPlayer(), CleoAvatar(), CleoVoiceStep(), FillBlank(), getDailyTip(), LearningPathPage() (+15 more)

### Community 17 - "EnhancedMetierCard.jsx"
Cohesion: 0.22
Nodes (14): TopMatches(), EnhancedMetierCard(), formatSalaryLabel(), RomeBadge(), SalaryBadge(), SectorBadge(), getMetierIconConfig(), MetierCardIcon() (+6 more)

### Community 18 - "PersonalizedPlanPage.jsx"
Cohesion: 0.10
Nodes (31): MetierLoadingSpinner(), FormationPathSection(), Title(), ProgressionSection(), SUBTITLES, ACTION_BASE, buildSublabel(), getActionsForStatus() (+23 more)

### Community 19 - "Label"
Cohesion: 0.18
Nodes (18): AdaptiveQuestion(), ThemeSettings(), EnhancedSignupForm(), ImprovedSignupProgressBar(), SignupProgress(), steps, GoogleIcon(), UnifiedSignupStep1() (+10 more)

### Community 20 - "CardDescription"
Cohesion: 0.10
Nodes (21): CleoUpgradePrompt(), ClusterAnalysisComponent(), DataDeletionRequest(), FormationCard(), OrganizationDashboard(), CareerMatchCard(), QuizResults(), CardDescription (+13 more)

### Community 21 - "DialogContent"
Cohesion: 0.15
Nodes (32): ShareResults(), EtablissementsTab(), AdminEstablishments(), AdminGdprOps(), AdminOpsCenter(), AdminUsers(), EstablishmentModal(), UserManagement() (+24 more)

### Community 22 - "Button"
Cohesion: 0.04
Nodes (76): lucide-react, BlurredMatches(), CareerCard(), CareerDetails(), ProfileSnapshot(), UnlockCTA(), AdminLogs(), AdminSupport() (+68 more)

### Community 23 - "InterviewPage.jsx"
Cohesion: 0.09
Nodes (17): InterviewResults(), scoreColor(), icons, InterviewSetup(), QUESTION_COUNTS, LiveInterview(), LoadingFallback(), InterviewPage() (+9 more)

### Community 24 - "useAuth"
Cohesion: 0.11
Nodes (22): CookieConsentBanner(), BugReportToggle(), RGPDPreferences(), CompanyCard(), SpontaneousApplicationFinder(), Switch, AuthContext, useAuth() (+14 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.11
Nodes (29): ActualitesDetailPage, ActualitesPage, MetaTags(), CURATED_ARTICLES, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard() (+21 more)

### Community 26 - "SignupFormValidation.js"
Cohesion: 0.32
Nodes (8): useSignupForm(), SignupService, validateDateOfBirth(), validateEmail(), validateEstablishmentCode(), validatePassword(), validatePhone(), validateStep()

### Community 27 - "LyceesPage.jsx"
Cohesion: 0.22
Nodes (9): LyceeCard(), TYPE_BADGE, TYPE_ICON, TYPE_ICON_BG, FILIERES_PRO, LyceesPage(), SERIES_TECHNO, STATUT_FILTERS (+1 more)

### Community 28 - "toaster.jsx"
Cohesion: 0.19
Nodes (11): Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport, SafeToastProvider() (+3 more)

### Community 29 - "Separator"
Cohesion: 0.07
Nodes (32): class-variance-authority@^0.7.1, class-variance-authority, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, Field(), FieldContent() (+24 more)

### Community 30 - "useToast"
Cohesion: 0.12
Nodes (50): date-fns, EnhancedQuestionCard(), AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), AdminBlog(), AdminLegalVersions() (+42 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.05
Nodes (57): AdminEstablishmentDashboard(), ConnectionActivityChart(), DashboardStats(), StatCard(), EstablishmentInfo(), InfoRow(), InscriptionGrowthChart(), COLORS (+49 more)

### Community 32 - "ContentManagementPage.jsx"
Cohesion: 0.19
Nodes (12): ALLOWED_TYPES, BlogForm(), BlogCard, ALLOWED_IMAGE_TYPES, BLOG_CATEGORIES, BlogSection(), ContentManagementPage(), EMPTY_FORM (+4 more)

### Community 33 - "RecommendationsPage.jsx"
Cohesion: 0.19
Nodes (14): Blog(), BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Breadcrumbs(), routeNameMap, blogCategories (+6 more)

### Community 34 - "CleoSidebar.jsx"
Cohesion: 0.18
Nodes (15): AdminTestsExport(), CleoSidebar(), relativeDate(), Header(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel (+7 more)

### Community 35 - "matchingUtils.js"
Cohesion: 0.12
Nodes (16): MATCHING_CONFIG, advancedMatchingService, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility(), calculateValueAlignment(), detectContradictions() (+8 more)

### Community 36 - "TabsList"
Cohesion: 0.06
Nodes (60): pdfjs-dist@^3.11.174, pdfjs-dist, AdminTests(), EstablishmentEditForm(), AdminTestsDetailModal(), AdminTestsSummaryCards(), SummaryCard(), AdminTestsVisualization() (+52 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.15
Nodes (14): adaptiveTestQuestions, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, realBlogDataService, realCareerDataService, realEstablishmentDataService, realFormationDataService (+6 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.05
Nodes (36): EDIT_MODE_STYLES, POPUP_STYLES, __dirname, __filename, inlineEditDevPlugin(), auditor, __dirname, DIST_DIR (+28 more)

### Community 39 - "EstablishmentsTable.jsx"
Cohesion: 0.17
Nodes (8): TestCompletionIndicator(), AdminBadge(), AdminButton(), BadgesWidget(), TooltipContent, socialMediaService, getUserProfile(), isUserAdmin()

### Community 40 - "PageHelmet"
Cohesion: 0.17
Nodes (18): AboutPage(), DynamicLegalContent(), LegalLayout(), navItems, PageHelmet(), useLegalDocument(), ConditionsGeneralesPage(), CookiePolicyPage() (+10 more)

### Community 41 - "vite.config.js"
Cohesion: 0.15
Nodes (10): vite@^4.4.5, @vitejs/plugin-react@^4.0.3, __dirname, __filename, selectionModePlugin(), iframeRouteRestorationPlugin(), vite, @vitejs/plugin-react (+2 more)

### Community 42 - "CVTemplate.jsx"
Cohesion: 0.13
Nodes (21): uuid@^14.0.1, uuid, CVErrorBoundary, CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2() (+13 more)

### Community 43 - "Input"
Cohesion: 0.13
Nodes (27): FormationForm(), MetierForm(), OffreForm(), EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentForm(), ColorSettings(), GeneralSettings() (+19 more)

### Community 44 - "linkedData.js"
Cohesion: 0.26
Nodes (12): ParcoursupDetailsModal(), isValidUUID(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers() (+4 more)

### Community 45 - "MetiersExplorer.jsx"
Cohesion: 0.24
Nodes (11): fetchAllMetiers(), MetierCard(), MetiersExplorer(), ExploreMetiersPage(), FAQ(), formationToSlug(), metierToSlug(), slugify() (+3 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.12
Nodes (20): LandingHeroPage, MaintenancePage, MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings() (+12 more)

### Community 47 - "auth/EnhancedSignupForm.jsx"
Cohesion: 0.60
Nodes (3): EnhancedSignupForm(), INTERESTS_LIST, SignupForm()

### Community 48 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.16
Nodes (18): @babel/generator@^7.26.3, COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename, findJSXElementAtPosition(), generateCode(), generateSourceWithMap() (+10 more)

### Community 51 - "NotificationCenter.jsx"
Cohesion: 0.48
Nodes (5): formatTimeAgo(), getIconForType(), NotificationList(), NotificationPreferences(), notificationService

### Community 52 - "FAQPage.jsx"
Cohesion: 0.24
Nodes (6): categories, FAQCategories(), FAQHero(), FAQSearch(), faqData, FAQPage()

### Community 53 - "HomePage.jsx"
Cohesion: 0.14
Nodes (19): HomePage, ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage(), NewsPreview, Reveal() (+11 more)

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 55 - "providerConfig.jsx"
Cohesion: 0.06
Nodes (40): EstablishmentLoginForm(), MetierErrorState(), CVUploadSection(), SetupGuide(), StripeProvider(), Alert, AlertDescription, AlertTitle (+32 more)

### Community 56 - "ProfileTest.jsx"
Cohesion: 0.24
Nodes (6): AdaptiveOrientationTest(), ProfileTest(), questionIcons, questions, runTestValidation(), validateQuestions()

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
Cohesion: 0.16
Nodes (20): FilterPanel(), EnhancedFormationFilters(), EnhancedJobFilters(), FilterPanel(), CONTRACT_TYPES, ContractTypeFilter(), EXPERIENCE_LEVELS, ExperienceFilter() (+12 more)

### Community 61 - "devDependencies"
Cohesion: 0.07
Nodes (29): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+21 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.25
Nodes (12): CompactPreview(), CVFormDataManager(), CVTemplateGallery(), FloatingActionBar(), FormFieldGroup(), AccordionSection(), MobileFormLayout(), PreviewToggle() (+4 more)

### Community 63 - "notifications/NotificationBell.jsx"
Cohesion: 0.46
Nodes (3): NotificationBell(), NotificationsSystem(), PopoverContent

### Community 64 - "ActualitesPage.jsx"
Cohesion: 0.11
Nodes (14): react-helmet-async, App(), EnhancedTestPage, ConsentGatedAnalytics(), RouteTitles(), TITLES, StructuredData(), endDrag() (+6 more)

### Community 65 - "adminAuth.js"
Cohesion: 0.22
Nodes (15): ADMIN_EMAILS, createUserProfile(), getDashboardRoute(), getPermissionsByRole(), getRoleByEmail(), getRoleFromSupabaseUser(), guardPermission(), hasPermission() (+7 more)

### Community 66 - "BlogCacheService"
Cohesion: 0.19
Nodes (4): blogCache, BlogCacheService, CACHE_KEYS, TTL

### Community 67 - "MarcheTravailCard.jsx"
Cohesion: 0.36
Nodes (7): colorBar, colorBg, colorText, fmt(), MarcheTravailCard(), Stat(), tensionDisplay()

### Community 68 - "MetierMatcher.jsx"
Cohesion: 0.33
Nodes (4): CAREERS, createEmptyVector(), normalizeVector(), TestResultsService

### Community 69 - "metierRecommendationService.js"
Cohesion: 0.18
Nodes (12): useMetierFeedback(), metierFeedbackService, DIM_LABELS, LIGHT_FIELDS, loadCatalogue(), METIER_FIELDS, metierRecommendationService, romeService (+4 more)

### Community 70 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 71 - "ChatInterface.jsx"
Cohesion: 0.14
Nodes (23): ChatInterface(), MessageBubble(), Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CleoAvatar(), ChoiceGroup() (+15 more)

### Community 72 - "ProfileResultsPage.jsx"
Cohesion: 0.24
Nodes (13): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, clearTestProgress(), computeProfile(), computeProfileCode() (+5 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "geoService.js"
Cohesion: 0.73
Nodes (5): fromGeoApi(), fromGeoplateforme(), getJson(), isValid(), searchCommunes()

### Community 75 - "form.jsx"
Cohesion: 0.12
Nodes (17): @radix-ui/react-slot@^1.0.2, @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+9 more)

### Community 76 - "emailService.js"
Cohesion: 0.31
Nodes (5): EMAIL_TYPES, EmailService, isEmail(), isUrl(), toNumber()

### Community 77 - "validateSignupForm.js"
Cohesion: 0.24
Nodes (7): validateEmail(), validatePassword(), validatePhone(), validateRequired(), validateStep1(), validateStep2(), validateStep3()

### Community 78 - "SortantsFormationCard.jsx"
Cohesion: 0.36
Nodes (7): colorBar, colorBg, colorText, fmtN(), fmtPct(), rateColor(), SortantsFormationCard()

### Community 79 - "useJobFilters.js"
Cohesion: 0.31
Nodes (7): DEFAULT_FILTERS, loadSavedFilters(), useJobFilters(), calculateDistance(), deg2rad(), filterFormationsByLocation(), NOMINATIM_API_URL

### Community 81 - "adaptiveTestLogic.js"
Cohesion: 0.22
Nodes (7): FINAL_CALIBRATION, INITIAL_QUESTIONS, SECTOR_SPECIFIC_QUESTIONS, calculateMatches(), matchesKeywords(), METIER_ENRICHED_DATA, ROME_DOMAINS

### Community 82 - "MetierDetailPage.jsx"
Cohesion: 0.10
Nodes (19): OnisepCard(), metierDetailSEO(), mockMetiers, ExpandableList(), FormattedText(), getRiasecData(), MetierDetailPage(), toSafeArray() (+11 more)

### Community 83 - "CardTitle"
Cohesion: 0.10
Nodes (22): TestProgressBar(), UserProfilePreview(), AdminLaunchControl(), CleoProfileWidget(), ProfileCompletionChecklist(), ProfileSynthesis(), ActionPlanSection(), TestResultsSection() (+14 more)

### Community 85 - "cvParserService.js"
Cohesion: 0.50
Nodes (3): mammoth@^1.6.0, mammoth, cvParserService

### Community 86 - "framer-motion"
Cohesion: 0.09
Nodes (25): framer-motion, CLEO_POSES, CleoMascot(), Footer(), classics, moderns, CTASection(), FiveSteps() (+17 more)

### Community 87 - "utils.js"
Cohesion: 0.13
Nodes (15): LocationFilter(), normalize(), CityAutocomplete(), DiplomaGoals(), DiplomaSearch(), DiplomaSelector(), EstablishmentSearch(), InstitutionSearchSplit() (+7 more)

### Community 88 - "JobDetailDescription.jsx"
Cohesion: 0.33
Nodes (9): COLOR_CLASSES, getSectionMeta(), isBulletLine(), isSectionHeader(), JobDetailDescription(), parsePlainText(), SECTION_META, SectionBlock() (+1 more)

### Community 89 - "JobDetailHero.jsx"
Cohesion: 0.40
Nodes (7): JobDetailHero(), JobDetailSummary(), SummaryItem(), formatContractType(), formatPublicationDate(), formatSalary(), getContractColor()

### Community 90 - "constellationNodes.js"
Cohesion: 0.24
Nodes (6): constellationNodes, formationLabels, formationNodes, metierNodes, jobsDatabase, TRAIT_MAPPING

### Community 91 - "UserFilterComponent.jsx"
Cohesion: 0.27
Nodes (14): UserFilterComponent(), MessagingSystem(), Avatar, AvatarFallback, AvatarImage, Command, CommandDialog(), CommandEmpty (+6 more)

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 94 - "employerSummary.js"
Cohesion: 0.27
Nodes (12): CompanyCard(), hiringLabel(), EmployerInfo(), EmployerLogo(), AlternanceJobCard(), bySiren, flush(), getEmployer() (+4 more)

### Community 95 - "navigation-menu.jsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 98 - "chart.jsx"
Cohesion: 0.36
Nodes (8): ChartContainer, ChartContext, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload(), THEMES, useChart()

### Community 99 - "input-group.jsx"
Cohesion: 0.28
Nodes (8): InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea()

### Community 100 - "ResourcesPage.jsx"
Cohesion: 0.39
Nodes (7): norm(), RESOURCES, ResourcesPage(), safeStr(), trackEvent(), TrackingService, trackPageView()

### Community 101 - "educationApi.js"
Cohesion: 0.31
Nodes (5): educationApi, normalizeLimitOffset(), normalizeSecteur(), toInt(), toStr()

### Community 106 - "TestResultsPage.jsx"
Cohesion: 0.12
Nodes (18): AdaptiveTestInterface(), DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel(), GROWTH_LABELS, MetierCard(), RIASEC_NAMES, ScoreBar() (+10 more)

### Community 109 - "LyceeDetailPage.jsx"
Cohesion: 0.11
Nodes (20): CATEGORY_STYLES, classifyFormation(), cleanFormationLabel(), detectFilieresFromText(), FORMATION_CATEGORIES, InfoRow(), LyceeDetailPage(), SECTEUR_KEYWORDS (+12 more)

### Community 110 - "PasswordGenerator.jsx"
Cohesion: 0.46
Nodes (4): PasswordGenerator(), copyToClipboard(), generateSecurePassword(), validatePassword()

### Community 111 - "carousel.jsx"
Cohesion: 0.39
Nodes (7): Carousel, CarouselContent, CarouselContext, CarouselItem, CarouselNext, CarouselPrevious, useCarousel()

### Community 112 - "empty.jsx"
Cohesion: 0.29
Nodes (7): Empty(), EmptyContent(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants, EmptyTitle()

### Community 113 - "BlogCarousel.jsx"
Cohesion: 0.36
Nodes (4): BlogCarousel(), ImageOptimizer(), faqBlogArticles, getImageUrl()

### Community 114 - "HelpButton.jsx"
Cohesion: 0.43
Nodes (3): HELP_SECTIONS, HelpIcon(), HelpTooltip()

### Community 115 - "AdminGdprDocs.jsx"
Cohesion: 0.40
Nodes (5): AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS

### Community 116 - "react-router-dom"
Cohesion: 0.08
Nodes (12): react-router-dom, BlurredMetierCard(), Dashboard(), DashboardSidebar(), ForEstablishments(), EXPLORE_MENU, EXPLORE_PATHS, PROFILE_PATHS (+4 more)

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
Cohesion: 0.44
Nodes (6): matchesKeywords(), norm(), useAlternanceSearch(), useCompanySearch(), invokeEdge(), wait()

### Community 125 - "dimensions.js"
Cohesion: 0.50
Nodes (4): createEmptyVector(), DIMENSION_KEYS, DIMENSIONS, normalizeVector()

### Community 126 - "DashboardOverview.jsx"
Cohesion: 0.20
Nodes (8): calcCompletion(), DashboardOverview(), onActivate(), PROFILE_FIELDS, RIASEC_COLORS, RIASEC_LABELS, TestHistoryInline(), WidgetErrorBoundary

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "ResultsDisplay.jsx"
Cohesion: 0.60
Nodes (5): getScoreBg(), getScoreColor(), InfoCard(), ResultsDisplay(), ScoreCard()

### Community 132 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, eslint, lint, preview, seo:audit

### Community 133 - "SubscriptionErrorBoundary"
Cohesion: 0.31
Nodes (3): CurrentPlanContent(), CurrentPlanSection(), SubscriptionErrorBoundary

### Community 134 - "FeaturedEmployers.jsx"
Cohesion: 0.70
Nodes (4): departmentOf(), EmployerTile(), FeaturedEmployers(), getFeaturedEmployers()

### Community 135 - "eventTracker.js"
Cohesion: 0.31
Nodes (4): NotificationContext, EventTracker, NotificationService, WeeklyReportService

### Community 136 - "AuthPage.jsx"
Cohesion: 0.33
Nodes (6): AuthLayout(), AuthTabs(), LoginForm(), PasswordInput(), AuthPage(), authStyles

### Community 139 - "competenciesService.js"
Cohesion: 0.50
Nodes (3): competenciesService, HARD_SKILLS_DICT, SOFT_SKILLS_DICT

### Community 140 - "emailTemplates.js"
Cohesion: 0.67
Nodes (3): emailTemplates, escapeAttr(), escapeHtml()

### Community 142 - "CleoPreferencesModal.jsx"
Cohesion: 0.43
Nodes (7): CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences(), SectionTitle(), ToggleRow()

### Community 145 - "RGPDCompliance.js"
Cohesion: 0.83
Nodes (3): getConsentRequirements(), isEUUser(), validateConsent()

### Community 148 - "DynamicBackground.jsx"
Cohesion: 0.50
Nodes (3): DynamicBackground(), ORBS, SCROLL_PALETTES

### Community 149 - "PageTransition.jsx"
Cohesion: 0.50
Nodes (3): PageTransition(), reducedVariants, variants

### Community 150 - "web-vitals"
Cohesion: 0.67
Nodes (3): web-vitals@^4.2.4, web-vitals, reportWebVitals()

### Community 211 - "CleoWidget.jsx"
Cohesion: 0.14
Nodes (19): CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), ALL_FEATURES, FEATURES, PRICE_MODES (+11 more)

## Knowledge Gaps
- **65 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `Card`, `App.jsx`, `AlternanceFinder.jsx`, `JobDetailPage.jsx`, `careerMatching.js`, `dependencies`, `cn`, `SelectContent`, `AnimatedItem`, `package.json`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `EnhancedMetierCard.jsx`, `PersonalizedPlanPage.jsx`, `Label`, `CardDescription`, `DialogContent`, `Button`, `InterviewPage.jsx`, `useAuth`, `ActualitesDetailPage.jsx`, `SignupFormValidation.js`, `LyceesPage.jsx`, `toaster.jsx`, `Separator`, `useToast`, `MyDocumentsPage.jsx`, `ContentManagementPage.jsx`, `RecommendationsPage.jsx`, `CleoSidebar.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PageHelmet`, `CVTemplate.jsx`, `Input`, `linkedData.js`, `MetiersExplorer.jsx`, `LandingHeroPage.jsx`, `auth/EnhancedSignupForm.jsx`, `securityService.js`, `NotificationCenter.jsx`, `FAQPage.jsx`, `HomePage.jsx`, `providerConfig.jsx`, `ProfileTest.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `notifications/NotificationBell.jsx`, `ActualitesPage.jsx`, `MarcheTravailCard.jsx`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `form.jsx`, `SortantsFormationCard.jsx`, `useJobFilters.js`, `MetierDetailPage.jsx`, `CardTitle`, `framer-motion`, `utils.js`, `JobDetailDescription.jsx`, `JobDetailHero.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `UpgradePlan.jsx`, `chart.jsx`, `input-group.jsx`, `ResourcesPage.jsx`, `dashboard/EstablishmentStats.jsx`, `TestResultsPage.jsx`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `HelpButton.jsx`, `AdminGdprDocs.jsx`, `react-router-dom`, `invokeEdge`, `DashboardOverview.jsx`, `ResultsDisplay.jsx`, `SubscriptionErrorBoundary`, `FeaturedEmployers.jsx`, `eventTracker.js`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `DynamicBackground.jsx`, `PageTransition.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.239) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03467643467643468 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `customSupabaseClient.js`, `Card`, `App.jsx`, `react`, `AlternanceFinder.jsx`, `JobDetailPage.jsx`, `careerMatching.js`, `dependencies`, `cn`, `SelectContent`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `package.json`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `EnhancedMetierCard.jsx`, `PersonalizedPlanPage.jsx`, `Label`, `CardDescription`, `DialogContent`, `InterviewPage.jsx`, `useAuth`, `ActualitesDetailPage.jsx`, `LyceesPage.jsx`, `toaster.jsx`, `useToast`, `MyDocumentsPage.jsx`, `ContentManagementPage.jsx`, `RecommendationsPage.jsx`, `CleoSidebar.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PageHelmet`, `Input`, `linkedData.js`, `MetiersExplorer.jsx`, `LandingHeroPage.jsx`, `auth/EnhancedSignupForm.jsx`, `NotificationCenter.jsx`, `FAQPage.jsx`, `HomePage.jsx`, `providerConfig.jsx`, `ProfileTest.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `notifications/NotificationBell.jsx`, `MarcheTravailCard.jsx`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `form.jsx`, `SortantsFormationCard.jsx`, `MetierDetailPage.jsx`, `CardTitle`, `framer-motion`, `utils.js`, `JobDetailDescription.jsx`, `JobDetailHero.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `ResourcesPage.jsx`, `dashboard/EstablishmentStats.jsx`, `TestResultsPage.jsx`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `HelpButton.jsx`, `AdminGdprDocs.jsx`, `react-router-dom`, `DashboardOverview.jsx`, `ResultsDisplay.jsx`, `SubscriptionErrorBoundary`, `FeaturedEmployers.jsx`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `Card` be split into smaller, more focused modules?**
  _Cohesion score 0.06103225806451613 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `Card`, `App.jsx`, `AlternanceFinder.jsx`, `JobDetailPage.jsx`, `careerMatching.js`, `cn`, `SelectContent`, `AnimatedItem`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `EnhancedMetierCard.jsx`, `PersonalizedPlanPage.jsx`, `Label`, `CardDescription`, `DialogContent`, `useAuth`, `ActualitesDetailPage.jsx`, `LyceesPage.jsx`, `useToast`, `MyDocumentsPage.jsx`, `ContentManagementPage.jsx`, `RecommendationsPage.jsx`, `CleoSidebar.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PageHelmet`, `CVTemplate.jsx`, `Input`, `linkedData.js`, `MetiersExplorer.jsx`, `NotificationCenter.jsx`, `FAQPage.jsx`, `providerConfig.jsx`, `ProfileTest.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `notifications/NotificationBell.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `MetierDetailPage.jsx`, `CardTitle`, `framer-motion`, `utils.js`, `JobDetailHero.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `input-group.jsx`, `ErrorBoundary`, `TestResultsPage.jsx`, `LyceeDetailPage.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `react-router-dom`, `DashboardOverview.jsx`, `SubscriptionErrorBoundary`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.03821782178217822 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.049682875264270614 - nodes in this community are weakly interconnected._