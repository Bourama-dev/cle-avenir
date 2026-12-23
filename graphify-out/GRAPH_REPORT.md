# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 991 files · ~461,969 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3524 nodes · 14812 edges · 205 communities (135 shown, 70 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7a05e783`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- item.jsx
- App.jsx
- sidebar.jsx
- Input
- CardHeader
- careerMatching.js
- formationService.js
- cn
- Label
- riasecMatchingAlgorithm.js
- Button
- dependencies
- AdminDashboard.jsx
- SectorFilterEnhanced.jsx
- DialogContent
- CardContent
- useToast
- ScrollArea
- CVUploadSection.jsx
- ui/use-toast.js
- Header.jsx
- Card
- LearningPathPage.jsx
- Progress
- ActualitesDetailPage.jsx
- AnimatedItem
- LyceeCard.jsx
- ProfileCompletionModal.jsx
- AnalyticsDashboard.jsx
- ui/use-toast.js
- MyDocumentsPage.jsx
- providerConfig.jsx
- AdminSettings.jsx
- matchingUtils.js
- ActualitesPage.jsx
- TabsList
- realDataServices.test.js
- install-missing-components.js
- EstablishmentsTable.jsx
- PrivacyPage.jsx
- react-router-dom
- menubar.jsx
- ProfilePage.jsx
- linkedData.js
- react-router-dom
- LandingHeroPage.jsx
- HowItWorksPage.jsx
- securityService.js
- selection-mode-script.js
- ast-utils.js
- EstablishmentAuthContext.jsx
- react-helmet-async
- HomePage.jsx
- components.json
- WidgetErrorBoundary
- EnhancedMetierCard.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- DiplomaGoals.jsx
- devDependencies
- CVBuilderPage.jsx
- JobDetailPage.jsx
- JobExplorer.jsx
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- CleoActivitySystem.jsx
- metierRecommendationService.js
- FormationDetailsPanel.jsx
- framer-motion
- TestPage.jsx
- metierScoringService.js
- react
- form.jsx
- recharts
- validateSignupForm.js
- carousel.jsx
- bcryptjs
- testResultsUtils.js
- adaptiveTestLogic.js
- activityService.js
- AdminGdprDocs.jsx
- employerSummary.js
- @dnd-kit/utilities@^3.2.2
- Label
- LyceeDetailPage.jsx
- geoService.js
- HelpButton.jsx
- class-variance-authority
- UserFilterComponent.jsx
- careerProfileEmbeddingsService.js
- package.json
- metierService.js
- navigation-menu.jsx
- AnalyticsCharts.jsx
- JobDetailDescription.jsx
- chart.jsx
- userProfile.js
- AuthPage.jsx
- educationApi.js
- monitoringService.js
- BlogLoadingState.jsx
- ThemeContext.jsx
- ErrorBoundary
- TestResultsPage.jsx
- input-group.jsx
- @radix-ui/react-collapsible
- jspdf
- PasswordGenerator.jsx
- tailwind-merge
- ActualitesPage.jsx
- ContentManagementPage.jsx
- MetierCard.jsx
- SubscriptionDebugPanel.jsx
- NotificationContext.jsx
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- useAlternanceSearch.js
- dimensions.js
- ResultsDisplay.jsx
- invoiceService.js
- .sendEmail
- semanticMatchingErrorHandler.js
- SignupPage.jsx
- scripts
- useFormationFilters.js
- cmdk
- planService.js
- constellationNodes.js
- useJobFilters.js
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- @fontsource/inter@^5.3.2
- TestFlowDebugger.jsx
- RGPDCompliance.js
- PersonalizedPlanPage.jsx
- input-otp@^1.4.2
- useEstablishmentAuth
- DynamicBackground.jsx
- web-vitals
- coverLetterTemplates.js
- expandedQuestions.js
- @radix-ui/react-navigation-menu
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
- PageTransition.jsx
- ResourcesPage.jsx
- CleoPreferencesModal.jsx
- CurrentPlanSection.jsx
- SortantsFormationCard.jsx
- react-helmet@^6.1.0
- @supabase/supabase-js
- @dnd-kit/core@^6.1.0
- FormationDetailPage.jsx
- react-hook-form
- @emotion/is-prop-valid@^1.2.1
- SettingsService.js
- @radix-ui/react-select
- @sentry/react
- @stripe/stripe-js@^2.4.0
- FeaturedEmployers.jsx
- vaul@^1.1.2
- terser@^5.37.0
- semanticSearchService.js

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
- `ButtonGroupText()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/button-group.jsx → src/lib/utils.js
- `ItemActions()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/item.jsx → src/lib/utils.js
- `ItemContent()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/item.jsx → src/lib/utils.js
- `ItemDescription()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/item.jsx → src/lib/utils.js
- `ItemFooter()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/item.jsx → src/lib/utils.js

## Import Cycles
- None detected.

## Communities (205 total, 70 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.03
Nodes (37): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+29 more)

### Community 1 - "item.jsx"
Cohesion: 0.20
Nodes (11): Item(), ItemActions(), ItemContent(), ItemDescription(), ItemFooter(), ItemGroup(), ItemHeader(), ItemMedia() (+3 more)

### Community 2 - "App.jsx"
Cohesion: 0.04
Nodes (83): AboutPage, AccountPage, ActionPlanPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers, AdminSettingsPage, AdminWeightAuditPage (+75 more)

### Community 3 - "sidebar.jsx"
Cohesion: 0.09
Nodes (25): SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader (+17 more)

### Community 4 - "Input"
Cohesion: 0.10
Nodes (23): EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentForm(), ProfileEditor(), EstablishmentLoginForm(), SearchBar(), LocationFilter(), normalize() (+15 more)

### Community 5 - "CardHeader"
Cohesion: 0.07
Nodes (46): EstablishmentLinkCard(), AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminMonitoring(), EstablishmentStats(), CareerProgressionChart(), EducationRequirements() (+38 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.08
Nodes (50): AdaptiveTestResults(), ProfessionsVerification(), RecommendedJobs(), quickMatchTest(), testCareerMatching(), verifyProfessionsTable(), buildReasons(), cacheGet() (+42 more)

### Community 7 - "formationService.js"
Cohesion: 0.24
Nodes (5): formationService, getFormationById(), queueRequest(), RequestQueue, requestQueueService

### Community 8 - "cn"
Cohesion: 0.07
Nodes (42): QuestionChoice(), EstablishmentMenu(), MenuItem(), CleoModeSelector(), modes, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem (+34 more)

### Community 9 - "Label"
Cohesion: 0.13
Nodes (35): ALLOWED_TYPES, BlogForm(), FormationForm(), MetierForm(), OffreForm(), EstablishmentFilters(), LanguageSettings(), AlternanceFilters() (+27 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.07
Nodes (33): CAREERS, questions, generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains(), buildRawCareerVectorFromROME(), scoreROME() (+25 more)

### Community 11 - "Button"
Cohesion: 0.09
Nodes (30): BlurredMetierCard(), AdminWiki(), PlusIcon(), CookieConsentBanner(), AICoachWidget(), AIInsightsWidget(), CoverLettersSection(), FilterSummary() (+22 more)

### Community 12 - "dependencies"
Cohesion: 0.04
Nodes (52): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, class-variance-authority@^0.7.1, date-fns@^4.1.0, @dnd-kit/sortable@^8.0.0, framer-motion@^10.16.4 (+44 more)

### Community 13 - "AdminDashboard.jsx"
Cohesion: 0.05
Nodes (54): AccountGate(), BirthDateStep(), ConsentStep(), TermsStep(), AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard() (+46 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.16
Nodes (20): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem, AccordionTrigger (+12 more)

### Community 15 - "DialogContent"
Cohesion: 0.17
Nodes (25): ShareResults(), EtablissementsTab(), AdminEstablishments(), AdminGdprOps(), AdminOpsCenter(), EstablishmentModal(), UserManagement(), BugReportButton() (+17 more)

### Community 16 - "CardContent"
Cohesion: 0.07
Nodes (40): ActionButton(), EstablishmentActions(), EstablishmentEditForm(), StatsGrid(), CleoActionPlan(), CleoChart(), CleoQuiz(), InteractiveComparison() (+32 more)

### Community 17 - "useToast"
Cohesion: 0.28
Nodes (26): AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), AdminBlog(), AdminLegalVersions(), SLUG_LABELS, AdminQA() (+18 more)

### Community 18 - "ScrollArea"
Cohesion: 0.15
Nodes (23): AdminSidebar(), FilterPanel(), AVAILABLE_DISTANCES, AVAILABLE_LEVELS, AVAILABLE_SECTORS, AVAILABLE_TYPES, EnhancedFormationFilters(), EnhancedJobFilters() (+15 more)

### Community 19 - "CVUploadSection.jsx"
Cohesion: 0.12
Nodes (27): pdfjs-dist, CVImport(), MetierErrorState(), CVDataReview(), CVUploadSection(), SetupGuide(), Alert, AlertDescription (+19 more)

### Community 20 - "ui/use-toast.js"
Cohesion: 0.11
Nodes (19): EnhancedQuestionCard(), BlogCommentForm(), Goals(), OverviewSection(), StatsGrid(), CompanyCard(), SpontaneousApplicationFinder(), NextSteps() (+11 more)

### Community 21 - "Header.jsx"
Cohesion: 0.13
Nodes (28): AdminTests(), AdminUsers(), AdminTestsExport(), AdminTestsSummaryCards(), SummaryCard(), AdminTestsTable(), AdminTestsVisualization(), COLORS (+20 more)

### Community 22 - "Card"
Cohesion: 0.08
Nodes (40): UserProfilePreview(), AdminSupport(), ContextPanel(), JobsSection(), EtablissementsSearch(), FormationCertification(), FormationDebouches(), FormationOffres() (+32 more)

### Community 23 - "LearningPathPage.jsx"
Cohesion: 0.09
Nodes (19): InterviewPage, InterviewResults(), scoreColor(), icons, InterviewSetup(), QUESTION_COUNTS, LiveInterview(), LoadingFallback() (+11 more)

### Community 24 - "Progress"
Cohesion: 0.11
Nodes (21): AdaptiveTestInterface(), CareerCard(), CareerDetails(), TestProgressBar(), AdminLaunchControl(), CleoProfileWidget(), DashboardOverview(), onActivate() (+13 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.17
Nodes (20): ActualitesDetailPage, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard(), ArticleView(), buildKPIs(), CATEGORY_STYLES (+12 more)

### Community 26 - "AnimatedItem"
Cohesion: 0.10
Nodes (38): categories, FAQCategories(), FAQSearch(), B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection() (+30 more)

### Community 27 - "LyceeCard.jsx"
Cohesion: 0.16
Nodes (9): TYPE_BADGE, TYPE_ICON, TYPE_ICON_BG, CACHE, fetchOnisepLycees(), LYCEE_TYPE_COLORS, LYCEE_TYPE_DESCRIPTIONS, LYCEE_TYPE_LABELS (+1 more)

### Community 28 - "ProfileCompletionModal.jsx"
Cohesion: 0.18
Nodes (11): AdminTestsFilters(), AlternanceCard(), AlternanceFinder(), ProfileCompletionModal(), FormationFilters(), LocationFilter(), UnifiedSignupStep3(), CityAutocomplete() (+3 more)

### Community 29 - "AnalyticsDashboard.jsx"
Cohesion: 0.17
Nodes (20): AnalyticsDashboard(), DetailedStatisticsPanel(), StatCard(), FilterBar(), SearchBar(), CareerExplorationTab(), CareerFamilyAnalysisTab(), CareerRecommendationsTab() (+12 more)

### Community 30 - "ui/use-toast.js"
Cohesion: 0.40
Nodes (10): AdminDataRequests(), formatDate(), isLate(), formatDate(), PrivacyRequestForm(), isOpen(), PrivacyRequestService, REQUEST_STATUS (+2 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.08
Nodes (35): AdminEstablishmentDashboard(), ConnectionActivityChart(), DashboardStats(), StatCard(), EstablishmentInfo(), InfoRow(), InscriptionGrowthChart(), COLORS (+27 more)

### Community 32 - "providerConfig.jsx"
Cohesion: 0.07
Nodes (26): StripeProvider(), Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport (+18 more)

### Community 33 - "AdminSettings.jsx"
Cohesion: 0.33
Nodes (6): AdminLogs(), AdminOverview(), AdminSettings(), AuthorizedEmails(), SettingsPreview(), HelpButton()

### Community 34 - "matchingUtils.js"
Cohesion: 0.17
Nodes (16): ConfidenceIndicator(), MATCHING_CONFIG, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility(), calculateValueAlignment(), detectContradictions() (+8 more)

### Community 35 - "ActualitesPage.jsx"
Cohesion: 0.18
Nodes (14): ActualitesPage, CATEGORY_STYLES, formatDate(), NewsCard(), NewsPreview(), SkeletonCard(), MetaTags(), CURATED_ARTICLES (+6 more)

### Community 36 - "TabsList"
Cohesion: 0.19
Nodes (23): AdminTestsDetailModal(), ActivityCard(), CleoActivitySystem(), SavedItems(), FavoritesSection(), IdealJobSection(), UserDetailModal(), AudienceSection() (+15 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.15
Nodes (14): adaptiveTestQuestions, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, realBlogDataService, realCareerDataService, realEstablishmentDataService, realFormationDataService (+6 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.05
Nodes (36): EDIT_MODE_STYLES, POPUP_STYLES, __dirname, __filename, inlineEditDevPlugin(), auditor, __dirname, DIST_DIR (+28 more)

### Community 39 - "EstablishmentsTable.jsx"
Cohesion: 0.21
Nodes (13): EstablishmentsTable(), TestCompletionIndicator(), BadgesWidget(), SocialMediaShare(), Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem (+5 more)

### Community 40 - "PrivacyPage.jsx"
Cohesion: 0.21
Nodes (13): CookiePreferences(), DynamicLegalContent(), useLegalDocument(), CookiePolicyPage(), colorMap, LCard(), LegalPage(), PrivacyPage() (+5 more)

### Community 41 - "react-router-dom"
Cohesion: 0.08
Nodes (26): react-router-dom, Breadcrumbs(), routeNameMap, Dashboard(), DashboardSidebar(), fetchAllMetiers(), MetierCard(), MetiersExplorer() (+18 more)

### Community 42 - "menubar.jsx"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 43 - "ProfilePage.jsx"
Cohesion: 0.12
Nodes (25): STATUS_ICONS, statuses, EDUCATION_LEVELS, INTEREST_OPTIONS, normalizeEducationLevel(), normalizeInterests(), normalizeStatus(), OLD_INTERESTS (+17 more)

### Community 44 - "linkedData.js"
Cohesion: 0.26
Nodes (12): ParcoursupDetailsModal(), isValidUUID(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers() (+4 more)

### Community 45 - "react-router-dom"
Cohesion: 0.10
Nodes (27): AboutPage(), Blog(), BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Footer(), LegalLayout() (+19 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.12
Nodes (20): LandingHeroPage, MaintenancePage, MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings() (+12 more)

### Community 47 - "HowItWorksPage.jsx"
Cohesion: 0.11
Nodes (18): CLEO_POSES, CleoMascot(), FAQHero(), classics, moderns, CTASection(), FiveSteps(), steps (+10 more)

### Community 48 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.10
Nodes (24): @babel/generator@^7.26.3, __dirname, __filename, selectionModePlugin(), COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename (+16 more)

### Community 51 - "EstablishmentAuthContext.jsx"
Cohesion: 0.23
Nodes (11): ACCESS_ERRORS, AUTH_ERRORS, claimAccess(), EstablishmentAuthContext, EstablishmentAuthProvider(), translate(), currentLegalVersions(), PRIVACY_VERSION (+3 more)

### Community 52 - "react-helmet-async"
Cohesion: 0.12
Nodes (10): react-helmet-async, App(), EnhancedTestPage, EstablishmentLoginPage, RouteTitles(), TITLES, StructuredData(), AdaptiveTestPage() (+2 more)

### Community 53 - "HomePage.jsx"
Cohesion: 0.21
Nodes (13): HomePage, ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage(), NewsPreview, Reveal() (+5 more)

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

### Community 60 - "DiplomaGoals.jsx"
Cohesion: 0.44
Nodes (6): DiplomaGoals(), DiplomaSearch(), DiplomaSelector(), formatDiplomaLevel(), getDiplomaColor(), LEVELS_OPTIONS

### Community 61 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+25 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.06
Nodes (51): uuid@^14.0.1, uuid, CoverLetterRenderer(), CoverLetterTemplate1(), CoverLetterTemplate2(), CoverLetterTemplate3(), CoverLetterTemplate4(), CoverLetterTemplate5() (+43 more)

### Community 63 - "JobDetailPage.jsx"
Cohesion: 0.12
Nodes (25): date-fns, getJobFamily(), JOB_FAMILIES, TrainingsSection(), PrepareInterviewButton(), JobDetailApplication(), JobDetailHero(), JobDetailSummary() (+17 more)

### Community 64 - "JobExplorer.jsx"
Cohesion: 0.21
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

### Community 68 - "CleoActivitySystem.jsx"
Cohesion: 0.47
Nodes (5): getStatus(), LearningRoadmap(), RoadmapNode(), STATUS_NODE, TYPE_ICON

### Community 69 - "metierRecommendationService.js"
Cohesion: 0.18
Nodes (12): useMetierFeedback(), metierFeedbackService, DIM_LABELS, LIGHT_FIELDS, loadCatalogue(), METIER_FIELDS, metierRecommendationService, romeService (+4 more)

### Community 70 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 71 - "framer-motion"
Cohesion: 0.11
Nodes (23): ChatInterface(), MessageBubble(), Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CleoAvatar(), ChoiceGroup() (+15 more)

### Community 72 - "TestPage.jsx"
Cohesion: 0.24
Nodes (13): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, clearTestProgress(), computeProfile(), computeProfileCode() (+5 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "react"
Cohesion: 0.04
Nodes (46): framer-motion, lucide-react, react, BlurredMatches(), ProfileSnapshot(), ResultsHeader(), UnlockCTA(), AdminButton() (+38 more)

### Community 75 - "form.jsx"
Cohesion: 0.17
Nodes (13): @radix-ui/react-slot, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, FormControl, FormDescription, FormFieldContext (+5 more)

### Community 76 - "recharts"
Cohesion: 0.14
Nodes (11): recharts, COLORS, EstablishmentCharts(), mockActivityData, mockFormationData, mockGrowthData, CleoAnalytics(), CustomTooltip() (+3 more)

### Community 77 - "validateSignupForm.js"
Cohesion: 0.24
Nodes (7): validateEmail(), validatePassword(), validatePhone(), validateRequired(), validateStep1(), validateStep2(), validateStep3()

### Community 78 - "carousel.jsx"
Cohesion: 0.39
Nodes (7): Carousel, CarouselContent, CarouselContext, CarouselItem, CarouselNext, CarouselPrevious, useCarousel()

### Community 80 - "testResultsUtils.js"
Cohesion: 0.29
Nodes (3): advancedMatchingService, calculateRIASECProfile(), processAdvancedTestResults()

### Community 81 - "adaptiveTestLogic.js"
Cohesion: 0.22
Nodes (7): FINAL_CALIBRATION, INITIAL_QUESTIONS, SECTOR_SPECIFIC_QUESTIONS, calculateMatches(), matchesKeywords(), METIER_ENRICHED_DATA, ROME_DOMAINS

### Community 82 - "activityService.js"
Cohesion: 0.19
Nodes (11): LOCAL_ACTIVITY_CATALOG, activityService, DIMENSION_LABELS, DOMAIN_TO_SKILL_TAGS, learningPathService, RIASEC_SKILL_MAP, localActivityProgress, readAll() (+3 more)

### Community 83 - "AdminGdprDocs.jsx"
Cohesion: 0.40
Nodes (5): AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS

### Community 84 - "employerSummary.js"
Cohesion: 0.29
Nodes (11): CompanyCard(), hiringLabel(), EmployerInfo(), EmployerLogo(), bySiren, flush(), getEmployer(), getEmployerLogo() (+3 more)

### Community 86 - "Label"
Cohesion: 0.14
Nodes (25): AdaptiveOrientationTest(), AdaptiveQuestion(), ColorSettings(), GeneralSettings(), MaintenanceSettings(), ThemeSettings(), AuthModal(), BugReportToggle() (+17 more)

### Community 87 - "LyceeDetailPage.jsx"
Cohesion: 0.18
Nodes (14): CATEGORY_STYLES, classifyFormation(), cleanFormationLabel(), detectFilieresFromText(), FORMATION_CATEGORIES, InfoRow(), LyceeDetailPage(), SECTEUR_KEYWORDS (+6 more)

### Community 88 - "geoService.js"
Cohesion: 0.73
Nodes (5): fromGeoApi(), fromGeoplateforme(), getJson(), isValid(), searchCommunes()

### Community 89 - "HelpButton.jsx"
Cohesion: 0.43
Nodes (3): HELP_SECTIONS, HelpIcon(), HelpTooltip()

### Community 90 - "class-variance-authority"
Cohesion: 0.20
Nodes (10): class-variance-authority, Empty(), EmptyContent(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants, EmptyTitle() (+2 more)

### Community 91 - "UserFilterComponent.jsx"
Cohesion: 0.19
Nodes (14): UserFilterComponent(), NotificationBell(), NotificationsSystem(), Command, CommandDialog(), CommandEmpty, CommandGroup, CommandInput (+6 more)

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 93 - "package.json"
Cohesion: 0.05
Nodes (42): clsx@^2.1.1, @emailjs/browser@^3.12.1, embla-carousel-react@^8.6.0, @fontsource/instrument-serif@^5.3.1, query-string@^9.0.0, @radix-ui/react-accordion@^1.2.2, @radix-ui/react-alert-dialog@^1.0.5, @radix-ui/react-aspect-ratio@^1.1.8 (+34 more)

### Community 94 - "metierService.js"
Cohesion: 0.21
Nodes (7): mockMetiers, getCachedMetier(), isCacheExpired(), setCachedMetier(), metierService, RIASEC_LEXICON, romeApiService

### Community 95 - "navigation-menu.jsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 96 - "AnalyticsCharts.jsx"
Cohesion: 0.29
Nodes (5): COLORS, ComparisonBarChart(), SkillsRadarChart(), StudentDetailAnalysis(), TemporalComparisonTool()

### Community 97 - "JobDetailDescription.jsx"
Cohesion: 0.33
Nodes (9): COLOR_CLASSES, getSectionMeta(), isBulletLine(), isSectionHeader(), JobDetailDescription(), parsePlainText(), SECTION_META, SectionBlock() (+1 more)

### Community 98 - "chart.jsx"
Cohesion: 0.36
Nodes (8): ChartContainer, ChartContext, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload(), THEMES, useChart()

### Community 99 - "userProfile.js"
Cohesion: 0.33
Nodes (3): AdminBadge(), getUserProfile(), isUserAdmin()

### Community 100 - "AuthPage.jsx"
Cohesion: 0.44
Nodes (5): AuthLayout(), AuthTabs(), LoginForm(), AuthPage(), authStyles

### Community 101 - "educationApi.js"
Cohesion: 0.31
Nodes (5): educationApi, normalizeLimitOffset(), normalizeSecteur(), toInt(), toStr()

### Community 106 - "TestResultsPage.jsx"
Cohesion: 0.13
Nodes (14): MetierLoadingSpinner(), MetierFilterPanel(), PlanAccessMessage(), PlanLimitationContext, usePlanLimitation(), adaptiveQuestionPool, OPTIONS, AXIS_SECTOR_CONFIGS (+6 more)

### Community 107 - "input-group.jsx"
Cohesion: 0.28
Nodes (8): InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea()

### Community 110 - "PasswordGenerator.jsx"
Cohesion: 0.46
Nodes (4): PasswordGenerator(), copyToClipboard(), generateSecurePassword(), validatePassword()

### Community 112 - "ActualitesPage.jsx"
Cohesion: 0.23
Nodes (7): ConsentGatedAnalytics(), endDrag(), findScroller(), installDragScroll(), removeOldDrafts(), rootElement, consentManager

### Community 113 - "ContentManagementPage.jsx"
Cohesion: 0.20
Nodes (11): BlogCard, faqBlogArticles, getImageUrl(), ALLOWED_IMAGE_TYPES, BLOG_CATEGORIES, BlogSection(), ContentManagementPage(), EMPTY_FORM (+3 more)

### Community 114 - "MetierCard.jsx"
Cohesion: 0.36
Nodes (7): DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel(), GROWTH_LABELS, MetierCard(), RIASEC_NAMES, ScoreBar()

### Community 115 - "SubscriptionDebugPanel.jsx"
Cohesion: 0.38
Nodes (4): SubscriptionDebugPanel(), getDisplayPlanName(), PLAN_DISPLAY_NAMES, PLAN_TYPES

### Community 116 - "NotificationContext.jsx"
Cohesion: 0.31
Nodes (4): NotificationContext, EventTracker, NotificationService, WeeklyReportService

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

### Community 124 - "useAlternanceSearch.js"
Cohesion: 1.00
Nodes (3): matchesKeywords(), norm(), useAlternanceSearch()

### Community 125 - "dimensions.js"
Cohesion: 0.50
Nodes (4): createEmptyVector(), DIMENSION_KEYS, DIMENSIONS, normalizeVector()

### Community 126 - "ResultsDisplay.jsx"
Cohesion: 0.60
Nodes (5): getScoreBg(), getScoreColor(), InfoCard(), ResultsDisplay(), ScoreCard()

### Community 128 - ".sendEmail"
Cohesion: 0.31
Nodes (5): EMAIL_TYPES, EmailService, isEmail(), isUrl(), toNumber()

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "SignupPage.jsx"
Cohesion: 0.14
Nodes (24): EnhancedSignupForm(), ImprovedSignupProgressBar(), ParentalConsentModal(), SignupProgress(), StepIndicatorCircle(), GoogleIcon(), UnifiedSignupStep1(), UnifiedSignupStep2() (+16 more)

### Community 132 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, eslint, lint, preview, seo:audit

### Community 136 - "constellationNodes.js"
Cohesion: 0.17
Nodes (11): buildRoute(), layoutNodes(), PALETTE, seededRandom(), resize(), constellationNodes, formationLabels, formationNodes (+3 more)

### Community 137 - "useJobFilters.js"
Cohesion: 0.23
Nodes (10): useCompanySearch(), DEFAULT_FILTERS, loadSavedFilters(), useJobFilters(), invokeEdge(), wait(), calculateDistance(), deg2rad() (+2 more)

### Community 139 - "competenciesService.js"
Cohesion: 0.50
Nodes (3): competenciesService, HARD_SKILLS_DICT, SOFT_SKILLS_DICT

### Community 140 - "emailTemplates.js"
Cohesion: 0.67
Nodes (3): emailTemplates, escapeAttr(), escapeHtml()

### Community 143 - "TestFlowDebugger.jsx"
Cohesion: 0.43
Nodes (4): TestFlowDebugger(), getCareerStats(), incrementAction(), reinforceCareer()

### Community 145 - "RGPDCompliance.js"
Cohesion: 0.83
Nodes (3): getConsentRequirements(), isEUUser(), validateConsent()

### Community 146 - "PersonalizedPlanPage.jsx"
Cohesion: 0.10
Nodes (33): FormationPathSection(), Title(), ProgressionSection(), SUBTITLES, ACTION_BASE, buildSublabel(), getActionsForStatus(), RecommendedActionsSection() (+25 more)

### Community 149 - "DynamicBackground.jsx"
Cohesion: 0.50
Nodes (3): DynamicBackground(), ORBS, SCROLL_PALETTES

### Community 150 - "web-vitals"
Cohesion: 0.67
Nodes (3): web-vitals@^4.2.4, web-vitals, reportWebVitals()

### Community 186 - "PageTransition.jsx"
Cohesion: 0.50
Nodes (3): PageTransition(), reducedVariants, variants

### Community 187 - "ResourcesPage.jsx"
Cohesion: 0.39
Nodes (7): norm(), RESOURCES, ResourcesPage(), safeStr(), trackEvent(), TrackingService, trackPageView()

### Community 188 - "CleoPreferencesModal.jsx"
Cohesion: 0.43
Nodes (7): CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences(), SectionTitle(), ToggleRow()

### Community 189 - "CurrentPlanSection.jsx"
Cohesion: 0.31
Nodes (3): CurrentPlanContent(), CurrentPlanSection(), SubscriptionErrorBoundary

### Community 190 - "SortantsFormationCard.jsx"
Cohesion: 0.36
Nodes (7): colorBar, colorBg, colorText, fmtN(), fmtPct(), rateColor(), SortantsFormationCard()

### Community 194 - "FormationDetailPage.jsx"
Cohesion: 0.23
Nodes (13): EstablishmentStats(), StatCard(), ImageLoader(), formationDetailSEO(), Skeleton(), SkeletonRow(), FormationCertification, FormationDebouches (+5 more)

### Community 197 - "SettingsService.js"
Cohesion: 0.38
Nodes (4): AuditLoggingService, DEFAULT_SETTINGS, SettingsService, SettingsValidator

### Community 201 - "FeaturedEmployers.jsx"
Cohesion: 0.70
Nodes (4): departmentOf(), EmployerTile(), FeaturedEmployers(), getFeaturedEmployers()

## Knowledge Gaps
- **70 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `item.jsx`, `App.jsx`, `sidebar.jsx`, `Input`, `CardHeader`, `careerMatching.js`, `cn`, `Label`, `Button`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `DialogContent`, `CardContent`, `useToast`, `ScrollArea`, `CVUploadSection.jsx`, `ui/use-toast.js`, `Header.jsx`, `Card`, `LearningPathPage.jsx`, `Progress`, `ActualitesDetailPage.jsx`, `AnimatedItem`, `LyceeCard.jsx`, `ProfileCompletionModal.jsx`, `AnalyticsDashboard.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `providerConfig.jsx`, `AdminSettings.jsx`, `matchingUtils.js`, `ActualitesPage.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PrivacyPage.jsx`, `react-router-dom`, `menubar.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `LandingHeroPage.jsx`, `HowItWorksPage.jsx`, `securityService.js`, `EstablishmentAuthContext.jsx`, `react-helmet-async`, `HomePage.jsx`, `EnhancedMetierCard.jsx`, `DiplomaGoals.jsx`, `CVBuilderPage.jsx`, `JobDetailPage.jsx`, `JobExplorer.jsx`, `MarcheTravailCard.jsx`, `CleoActivitySystem.jsx`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `framer-motion`, `TestPage.jsx`, `form.jsx`, `recharts`, `carousel.jsx`, `AdminGdprDocs.jsx`, `employerSummary.js`, `Label`, `LyceeDetailPage.jsx`, `HelpButton.jsx`, `class-variance-authority`, `UserFilterComponent.jsx`, `package.json`, `metierService.js`, `navigation-menu.jsx`, `AnalyticsCharts.jsx`, `JobDetailDescription.jsx`, `chart.jsx`, `userProfile.js`, `AuthPage.jsx`, `BlogLoadingState.jsx`, `ThemeContext.jsx`, `TestResultsPage.jsx`, `input-group.jsx`, `PasswordGenerator.jsx`, `ActualitesPage.jsx`, `ContentManagementPage.jsx`, `MetierCard.jsx`, `SubscriptionDebugPanel.jsx`, `NotificationContext.jsx`, `useAlternanceSearch.js`, `ResultsDisplay.jsx`, `SignupPage.jsx`, `useFormationFilters.js`, `constellationNodes.js`, `useJobFilters.js`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `useEstablishmentAuth`, `DynamicBackground.jsx`, `PageTransition.jsx`, `ResourcesPage.jsx`, `CleoPreferencesModal.jsx`, `CurrentPlanSection.jsx`, `SortantsFormationCard.jsx`, `FormationDetailPage.jsx`, `FeaturedEmployers.jsx`?**
  _High betweenness centrality (0.230) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03474399164054336 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `customSupabaseClient.js`, `sidebar.jsx`, `Input`, `CardHeader`, `careerMatching.js`, `cn`, `Label`, `riasecMatchingAlgorithm.js`, `Button`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `DialogContent`, `CardContent`, `useToast`, `ScrollArea`, `CVUploadSection.jsx`, `ui/use-toast.js`, `Header.jsx`, `Card`, `LearningPathPage.jsx`, `Progress`, `ActualitesDetailPage.jsx`, `AnimatedItem`, `LyceeCard.jsx`, `ProfileCompletionModal.jsx`, `AnalyticsDashboard.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `providerConfig.jsx`, `AdminSettings.jsx`, `matchingUtils.js`, `ActualitesPage.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PrivacyPage.jsx`, `react-router-dom`, `menubar.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `LandingHeroPage.jsx`, `HowItWorksPage.jsx`, `HomePage.jsx`, `EnhancedMetierCard.jsx`, `DiplomaGoals.jsx`, `CVBuilderPage.jsx`, `JobDetailPage.jsx`, `JobExplorer.jsx`, `MarcheTravailCard.jsx`, `CleoActivitySystem.jsx`, `FormationDetailsPanel.jsx`, `framer-motion`, `TestPage.jsx`, `recharts`, `carousel.jsx`, `AdminGdprDocs.jsx`, `employerSummary.js`, `Label`, `LyceeDetailPage.jsx`, `HelpButton.jsx`, `UserFilterComponent.jsx`, `package.json`, `navigation-menu.jsx`, `JobDetailDescription.jsx`, `AuthPage.jsx`, `BlogLoadingState.jsx`, `TestResultsPage.jsx`, `PasswordGenerator.jsx`, `ContentManagementPage.jsx`, `MetierCard.jsx`, `SubscriptionDebugPanel.jsx`, `ResultsDisplay.jsx`, `SignupPage.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `useEstablishmentAuth`, `ResourcesPage.jsx`, `CleoPreferencesModal.jsx`, `CurrentPlanSection.jsx`, `SortantsFormationCard.jsx`, `FormationDetailPage.jsx`, `FeaturedEmployers.jsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04228380315336837 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `App.jsx`, `sidebar.jsx`, `Input`, `CardHeader`, `careerMatching.js`, `cn`, `Label`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `DialogContent`, `CardContent`, `useToast`, `ScrollArea`, `CVUploadSection.jsx`, `ui/use-toast.js`, `Header.jsx`, `Card`, `Progress`, `ActualitesDetailPage.jsx`, `AnimatedItem`, `LyceeCard.jsx`, `ProfileCompletionModal.jsx`, `AnalyticsDashboard.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `AdminSettings.jsx`, `ActualitesPage.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PrivacyPage.jsx`, `react-router-dom`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `HowItWorksPage.jsx`, `EnhancedMetierCard.jsx`, `CVBuilderPage.jsx`, `JobDetailPage.jsx`, `JobExplorer.jsx`, `CleoActivitySystem.jsx`, `framer-motion`, `TestPage.jsx`, `react`, `carousel.jsx`, `employerSummary.js`, `Label`, `LyceeDetailPage.jsx`, `UserFilterComponent.jsx`, `AuthPage.jsx`, `ErrorBoundary`, `TestResultsPage.jsx`, `input-group.jsx`, `ContentManagementPage.jsx`, `MetierCard.jsx`, `SubscriptionDebugPanel.jsx`, `SignupPage.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `CleoPreferencesModal.jsx`, `CurrentPlanSection.jsx`, `FormationDetailPage.jsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `sidebar.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09116809116809117 - nodes in this community are weakly interconnected._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.10374149659863946 - nodes in this community are weakly interconnected._