# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 986 files · ~459,979 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3484 nodes · 14678 edges · 208 communities (140 shown, 68 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f8ade028`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- Card
- App.jsx
- react
- Button
- JobDetailPage.jsx
- careerMatching.js
- dependencies
- cn
- Input
- riasecMatchingAlgorithm.js
- AnimatedItem
- package.json
- HowItWorksPage.jsx
- EnhancedJobFilters.jsx
- JobExplorer.jsx
- LearningPathPage.jsx
- EnhancedMetierCard.jsx
- PersonalizedPlanPage.jsx
- Label
- CardDescription
- DialogContent
- Badge
- InterviewPage.jsx
- useAuth
- ActualitesDetailPage.jsx
- SignupFormValidation.js
- LyceesPage.jsx
- TabsList
- Separator
- AdminDashboard.jsx
- MyDocumentsPage.jsx
- InterviewPage.jsx
- OffersFormationsPage.jsx
- CleoSidebar.jsx
- matchingUtils.js
- AnalyticsDashboard.jsx
- realDataServices.test.js
- install-missing-components.js
- EstablishmentsTable.jsx
- PreferencesRGPDPage.jsx
- vite.config.js
- CVTemplate.jsx
- Input
- OverviewSection.jsx
- MetiersExplorer.jsx
- LandingHeroPage.jsx
- auth/EnhancedSignupForm.jsx
- LearningRoadmap.jsx
- selection-mode-script.js
- ast-utils.js
- NotificationCenter.jsx
- AdminDataRequests.jsx
- HomePage.jsx
- components.json
- providerConfig.jsx
- main.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- EnhancedFormationFilters.jsx
- devDependencies
- CVBuilderPage.jsx
- AdminSettings.jsx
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
- SecurityAuditPage.jsx
- form.jsx
- emailService.js
- validateSignupForm.js
- SortantsFormationCard.jsx
- useJobFilters.js
- establishmentService.js
- adaptiveTestLogic.js
- MetierDetailPage.jsx
- CardTitle
- AnalyticsCharts.jsx
- CVUploadSection.jsx
- react-router-dom
- DiplomaSearch.jsx
- JobDetailDescription.jsx
- JobDetailHero.jsx
- constellationNodes.js
- UserFilterComponent.jsx
- careerProfileEmbeddingsService.js
- ProfilePage.jsx
- employerSummary.js
- navigation-menu.jsx
- ImprovedSignupProgressBar.jsx
- useToast
- chart.jsx
- input-group.jsx
- ResourcesPage.jsx
- educationApi.js
- monitoringService.js
- AdminEstablishmentDashboard.jsx
- careerStats.js
- ErrorBoundary
- TestResultsPage.jsx
- StarMapCanvas.jsx
- breadcrumb.jsx
- LyceeDetailPage.jsx
- PasswordGenerator.jsx
- carousel.jsx
- empty.jsx
- BlogCarousel.jsx
- HelpButton.jsx
- AdminGdprDocs.jsx
- MobileBottomNav.jsx
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- invokeEdge
- dimensions.js
- WidgetErrorBoundary
- invoiceService.js
- EstablishmentDashboard.jsx
- semanticMatchingErrorHandler.js
- ResultsDisplay.jsx
- scripts
- SubscriptionErrorBoundary
- FeaturedEmployers.jsx
- eventTracker.js
- LoginForm.jsx
- test-results/JobCard.jsx
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- CleoPreferencesModal.jsx
- ThemeContext.jsx
- RGPDCompliance.js
- planService.js
- semanticSearchService.js
- DynamicBackground.jsx
- PageTransition.jsx
- web-vitals
- coverLetterTemplates.js
- expandedQuestions.js
- TrainingsSection.jsx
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
- @dnd-kit/sortable@^8.0.0
- query-string@^9.0.0
- @radix-ui/react-avatar
- bcryptjs
- @dnd-kit/core@^6.1.0
- @dnd-kit/utilities@^3.2.2
- jspdf
- mammoth
- @radix-ui/react-checkbox
- @radix-ui/react-dialog
- @radix-ui/react-hover-card
- @radix-ui/react-navigation-menu
- @radix-ui/react-toggle
- @radix-ui/react-tabs
- react-dom
- @stripe/react-stripe-js@^2.3.1
- @vercel/speed-insights
- tailwind-merge
- PrepareInterviewButton.jsx
- SettingsService.js
- CleoWidget.jsx
- useEstablishmentAuth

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
- `TestProgressBar()` --calls--> `Progress`  [EXTRACTED]
  src/components/adaptive-test/TestProgressBar.jsx → src/components/ui/progress.jsx
- `fetchOnisepLycees()` --calls--> `invokeEdge()`  [EXTRACTED]
  src/services/onisepLyceeService.js → src/lib/edgeFunctions.js
- `Empty()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/empty.jsx → src/lib/utils.js
- `EmptyContent()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/empty.jsx → src/lib/utils.js
- `EmptyDescription()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/empty.jsx → src/lib/utils.js

## Import Cycles
- None detected.

## Communities (208 total, 68 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.04
Nodes (34): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+26 more)

### Community 1 - "Card"
Cohesion: 0.07
Nodes (45): UserProfilePreview(), AdminLogs(), AdminOverview(), ActionButton(), EstablishmentActions(), COLORS, EstablishmentCharts(), mockActivityData (+37 more)

### Community 2 - "App.jsx"
Cohesion: 0.04
Nodes (85): AboutPage, AccountPage, ActionPlanPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers, AdminSettingsPage, AdminWeightAuditPage (+77 more)

### Community 3 - "react"
Cohesion: 0.04
Nodes (21): lucide-react, react, BlurredMatches(), TestProgressBar(), UnlockCTA(), BlogLoadingState(), SkeletonBlogCard(), CleoProfileBuilder() (+13 more)

### Community 4 - "Button"
Cohesion: 0.14
Nodes (17): BlurredMetierCard(), AlternanceCard(), AlternanceFinder(), CookieConsent(), ProfileEditor(), LocationFilter(), ForEstablishments(), EducationSection() (+9 more)

### Community 5 - "JobDetailPage.jsx"
Cohesion: 0.15
Nodes (17): ImageLoader(), MetierCardSkeleton(), formationDetailSEO(), jobDetailSEO(), Skeleton(), SkeletonRow(), FormationCertification, FormationDebouches (+9 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.09
Nodes (48): AdaptiveTestResults(), ResultsHeader(), ProfileMetierMatcher(), quickMatchTest(), testCareerMatching(), buildReasons(), cacheGet(), cacheSet() (+40 more)

### Community 7 - "dependencies"
Cohesion: 0.04
Nodes (51): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0, @emailjs/browser@^3.12.1 (+43 more)

### Community 8 - "cn"
Cohesion: 0.05
Nodes (71): QuestionChoice(), EstablishmentMenu(), MenuItem(), FilterPanel(), EnhancedFormationFilters(), EnhancedJobFilters(), Calendar(), CalendarDayButton() (+63 more)

### Community 9 - "Input"
Cohesion: 0.11
Nodes (41): ALLOWED_TYPES, BlogForm(), FormationForm(), MetierForm(), OffreForm(), AdminQA(), AdminTestsFilters(), LanguageSettings() (+33 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.08
Nodes (32): AdaptiveOrientationTest(), ProfileTest(), questionIcons, questions, generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains() (+24 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.08
Nodes (43): categories, FAQCategories(), FAQSearch(), B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection() (+35 more)

### Community 12 - "package.json"
Cohesion: 0.05
Nodes (40): @emotion/is-prop-valid@^1.2.1, @radix-ui/react-aspect-ratio@^1.1.8, @radix-ui/react-collapsible@^1.1.12, @radix-ui/react-context-menu@^2.2.16, @radix-ui/react-dropdown-menu@^2.0.5, @radix-ui/react-menubar@^1.1.16, @radix-ui/react-progress@^1.0.3, @radix-ui/react-radio-group@^1.3.8 (+32 more)

### Community 13 - "HowItWorksPage.jsx"
Cohesion: 0.17
Nodes (13): classics, moderns, CTASection(), FiveSteps(), steps, ResultsSection(), stats, WhyChooseSection() (+5 more)

### Community 14 - "EnhancedJobFilters.jsx"
Cohesion: 0.06
Nodes (54): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), FormationCard(), FormationFilters(), ParcoursupDetailsModal(), SectorFilterEnhanced(), FAQ() (+46 more)

### Community 15 - "JobExplorer.jsx"
Cohesion: 0.25
Nodes (14): CompanySectorFilter(), SECTORS, JobCardSkeleton(), Pagination(), ResultsSummary(), ALL_SECTOR_ROMES, AlternanceTab(), CompaniesTab() (+6 more)

### Community 16 - "LearningPathPage.jsx"
Cohesion: 0.10
Nodes (22): LOCAL_ACTIVITY_CATALOG, ActivityCard(), ActivityPlayer(), CleoAvatar(), CleoVoiceStep(), FillBlank(), getDailyTip(), LearningPathPage() (+14 more)

### Community 17 - "EnhancedMetierCard.jsx"
Cohesion: 0.24
Nodes (13): TopMatches(), EnhancedMetierCard(), formatSalaryLabel(), RomeBadge(), SalaryBadge(), SectorBadge(), getMetierIconConfig(), MetierCardIcon() (+5 more)

### Community 18 - "PersonalizedPlanPage.jsx"
Cohesion: 0.10
Nodes (32): FormationPathSection(), Title(), ProgressionSection(), SUBTITLES, ACTION_BASE, buildSublabel(), getActionsForStatus(), RecommendedActionsSection() (+24 more)

### Community 19 - "Label"
Cohesion: 0.16
Nodes (25): AdaptiveQuestion(), AdminSidebar(), ColorSettings(), GeneralSettings(), MaintenanceSettings(), ThemeSettings(), EnhancedSignupForm(), ParentalConsentModal() (+17 more)

### Community 20 - "CardDescription"
Cohesion: 0.12
Nodes (20): recharts, AdminTestsVisualization(), COLORS, StatsGrid(), CleoAnalytics(), CustomTooltip(), CleoUpgradePrompt(), DataDeletionRequest() (+12 more)

### Community 21 - "DialogContent"
Cohesion: 0.16
Nodes (30): ShareResults(), AdminGdprOps(), AdminOpsCenter(), AdminUsers(), EstablishmentModal(), UserManagement(), TestGateModal(), BugReportButton() (+22 more)

### Community 22 - "Badge"
Cohesion: 0.07
Nodes (31): ProfileSnapshot(), AIInsightsWidget(), JobsSection(), FilterSummary(), FormationCertification(), FormationDebouches(), FormationOffres(), FormationProgramme() (+23 more)

### Community 23 - "InterviewPage.jsx"
Cohesion: 0.16
Nodes (7): icons, QUESTION_COUNTS, aiInterviewService, LEVELS, PERIOD_LABELS, gamificationService, interviewService

### Community 24 - "useAuth"
Cohesion: 0.09
Nodes (28): CookieConsentBanner(), CVFormDataManager(), AICoachWidget(), ClusterAnalysisComponent(), MetierRatingComponent(), SkeletonRating(), CVManagement(), SubscriptionDebugPanel() (+20 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.17
Nodes (20): ActualitesDetailPage, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard(), ArticleView(), buildKPIs(), CATEGORY_STYLES (+12 more)

### Community 26 - "SignupFormValidation.js"
Cohesion: 0.32
Nodes (8): useSignupForm(), SignupService, validateDateOfBirth(), validateEmail(), validateEstablishmentCode(), validatePassword(), validatePhone(), validateStep()

### Community 27 - "LyceesPage.jsx"
Cohesion: 0.13
Nodes (14): LyceeCard(), TYPE_BADGE, TYPE_ICON, TYPE_ICON_BG, FILIERES_PRO, SERIES_TECHNO, STATUT_FILTERS, TYPE_FILTERS (+6 more)

### Community 28 - "TabsList"
Cohesion: 0.33
Nodes (12): ActivityCard(), CleoActivitySystem(), SavedItems(), FavoritesSection(), IdealJobSection(), AudienceSection(), SEGMENTS, CareerModal() (+4 more)

### Community 29 - "Separator"
Cohesion: 0.06
Nodes (40): class-variance-authority@^0.7.1, @radix-ui/react-slot@^1.0.2, class-variance-authority, @radix-ui/react-slot, EstablishmentStats(), StatCard(), CleoModeSelector(), modes (+32 more)

### Community 30 - "AdminDashboard.jsx"
Cohesion: 0.06
Nodes (74): date-fns, AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), AdminBlog(), AdminLegalVersions(), SLUG_LABELS (+66 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.11
Nodes (35): ActionButton(), QuickActions(), SettingsImportExport(), CoverLetterRenderer(), CoverLetterTemplate1(), CoverLetterTemplate2(), CoverLetterTemplate3(), CoverLetterTemplate4() (+27 more)

### Community 32 - "InterviewPage.jsx"
Cohesion: 0.19
Nodes (10): InterviewPage, InterviewResults(), scoreColor(), InterviewSetup(), LiveInterview(), LoadingFallback(), InterviewPage(), COMPETENCIES (+2 more)

### Community 33 - "OffersFormationsPage.jsx"
Cohesion: 0.11
Nodes (25): Blog(), BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Breadcrumbs(), routeNameMap, Dashboard() (+17 more)

### Community 34 - "CleoSidebar.jsx"
Cohesion: 0.13
Nodes (22): AdminTestsExport(), CleoSidebar(), relativeDate(), Header(), MessagingSystem(), NotificationBell(), Avatar, AvatarFallback (+14 more)

### Community 35 - "matchingUtils.js"
Cohesion: 0.11
Nodes (19): ConfidenceIndicator(), MATCHING_CONFIG, advancedMatchingService, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility(), calculateValueAlignment() (+11 more)

### Community 36 - "AnalyticsDashboard.jsx"
Cohesion: 0.17
Nodes (20): AnalyticsDashboard(), DetailedStatisticsPanel(), StatCard(), FilterBar(), SearchBar(), CareerExplorationTab(), CareerFamilyAnalysisTab(), CareerRecommendationsTab() (+12 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.12
Nodes (17): adaptiveTestQuestions, CURATED_ARTICLES, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, CATEGORIES, newsService, realBlogDataService (+9 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.05
Nodes (36): EDIT_MODE_STYLES, POPUP_STYLES, __dirname, __filename, inlineEditDevPlugin(), auditor, __dirname, DIST_DIR (+28 more)

### Community 39 - "EstablishmentsTable.jsx"
Cohesion: 0.17
Nodes (8): TestCompletionIndicator(), AdminBadge(), AdminButton(), BadgesWidget(), TooltipContent, socialMediaService, getUserProfile(), isUserAdmin()

### Community 40 - "PreferencesRGPDPage.jsx"
Cohesion: 0.30
Nodes (8): CookiePreferences(), LegalLayout(), navItems, useLegalDocument(), ConditionsGeneralesPage(), CookiePolicyPage(), PolitiqueConfidentialitePage(), PreferencesRGPDPage()

### Community 41 - "vite.config.js"
Cohesion: 0.15
Nodes (10): vite@^4.4.5, @vitejs/plugin-react@^4.0.3, __dirname, __filename, selectionModePlugin(), iframeRouteRestorationPlugin(), vite, @vitejs/plugin-react (+2 more)

### Community 42 - "CVTemplate.jsx"
Cohesion: 0.14
Nodes (19): uuid, CVErrorBoundary, CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2(), CVTemplate3() (+11 more)

### Community 43 - "Input"
Cohesion: 0.13
Nodes (18): EtablissementsTab(), AdminEstablishments(), EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentFilters(), EstablishmentForm(), AuthModal(), SearchBar() (+10 more)

### Community 44 - "OverviewSection.jsx"
Cohesion: 0.42
Nodes (5): Goals(), MetierMatcher(), ProfileSummaryWidget(), OverviewSection(), StatsGrid()

### Community 45 - "MetiersExplorer.jsx"
Cohesion: 0.28
Nodes (10): fetchAllMetiers(), MetierCard(), MetiersExplorer(), ExploreMetiersPage(), formationToSlug(), metierToSlug(), slugify(), normalizedEquals() (+2 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.12
Nodes (20): LandingHeroPage, MaintenancePage, MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings() (+12 more)

### Community 47 - "auth/EnhancedSignupForm.jsx"
Cohesion: 0.47
Nodes (3): EnhancedSignupForm(), INTERESTS_LIST, SignupForm()

### Community 48 - "LearningRoadmap.jsx"
Cohesion: 0.47
Nodes (5): getStatus(), LearningRoadmap(), RoadmapNode(), STATUS_NODE, TYPE_ICON

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.16
Nodes (18): @babel/generator@^7.26.3, COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename, findJSXElementAtPosition(), generateCode(), generateSourceWithMap() (+10 more)

### Community 51 - "NotificationCenter.jsx"
Cohesion: 0.24
Nodes (10): RGPDPreferences(), formatTimeAgo(), getIconForType(), NotificationCenter(), NotificationList(), NotificationPreferences(), Switch, PrivacyDashboard() (+2 more)

### Community 52 - "AdminDataRequests.jsx"
Cohesion: 0.40
Nodes (10): AdminDataRequests(), formatDate(), isLate(), formatDate(), PrivacyRequestForm(), isOpen(), PrivacyRequestService, REQUEST_STATUS (+2 more)

### Community 53 - "HomePage.jsx"
Cohesion: 0.11
Nodes (23): CLEO_POSES, CleoMascot(), FAQHero(), ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage() (+15 more)

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 55 - "providerConfig.jsx"
Cohesion: 0.06
Nodes (31): StripeProvider(), Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport (+23 more)

### Community 56 - "main.jsx"
Cohesion: 0.26
Nodes (6): ConsentGatedAnalytics(), endDrag(), findScroller(), installDragScroll(), rootElement, consentManager

### Community 57 - "gtmTracking.js"
Cohesion: 0.21
Nodes (19): enqueue(), flushGtmQueue(), flushQueue(), getGtag(), hasAnalyticsConsent(), isBrowser(), _queue, safeNumber() (+11 more)

### Community 58 - "services/matchingAlgorithm.js"
Cohesion: 0.08
Nodes (28): mockMetiers, applyCriteriaMultiplier(), calculateAdvancedMatching(), calculateConfidence(), calculateDemandScore(), calculateGrowthScore(), calculateHybridScore(), calculateRIASECScore() (+20 more)

### Community 59 - "edit-mode-script.js"
Cohesion: 0.22
Nodes (17): ALLOWED_PARENT_ORIGINS, createDisabledTooltip(), disableEditMode(), enableEditMode(), findDisabledElementAtPoint(), findEditableElementAtPoint(), getParentOrigin(), handleDisabledElementHover() (+9 more)

### Community 60 - "EnhancedFormationFilters.jsx"
Cohesion: 0.22
Nodes (6): AVAILABLE_DISTANCES, AVAILABLE_LEVELS, AVAILABLE_SECTORS, AVAILABLE_TYPES, FilterPanel(), CityAutocomplete()

### Community 61 - "devDependencies"
Cohesion: 0.07
Nodes (29): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+21 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.27
Nodes (11): CompactPreview(), CVTemplateGallery(), FloatingActionBar(), FormFieldGroup(), AccordionSection(), MobileFormLayout(), PreviewToggle(), SectionManager() (+3 more)

### Community 63 - "AdminSettings.jsx"
Cohesion: 0.29
Nodes (5): AdminSettings(), AuthorizedEmails(), EstablishmentEditForm(), useSettingsNotifications(), SettingsPreview()

### Community 64 - "ActualitesPage.jsx"
Cohesion: 0.11
Nodes (14): react-helmet-async, ActualitesPage, App(), EnhancedTestPage, MetaTags(), RouteTitles(), TITLES, StructuredData() (+6 more)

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
Cohesion: 0.22
Nodes (6): CAREERS, openaiService, TestHistoryService, createEmptyVector(), normalizeVector(), TestResultsService

### Community 69 - "metierRecommendationService.js"
Cohesion: 0.19
Nodes (11): metierFeedbackService, DIM_LABELS, LIGHT_FIELDS, loadCatalogue(), METIER_FIELDS, metierRecommendationService, romeService, userProfileService (+3 more)

### Community 70 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 71 - "ChatInterface.jsx"
Cohesion: 0.13
Nodes (23): ChatInterface(), MessageBubble(), Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CleoAvatar(), ChoiceGroup() (+15 more)

### Community 72 - "ProfileResultsPage.jsx"
Cohesion: 0.24
Nodes (13): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, clearTestProgress(), computeProfile(), computeProfileCode() (+5 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "SecurityAuditPage.jsx"
Cohesion: 0.27
Nodes (5): CareerCard(), CareerDetails(), RgpdCompliancePage(), SecurityAuditPage(), rgpdAdminService

### Community 75 - "form.jsx"
Cohesion: 0.29
Nodes (8): FormControl, FormDescription, FormFieldContext, FormItem, FormItemContext, FormLabel, FormMessage, useFormField()

### Community 76 - "emailService.js"
Cohesion: 0.29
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

### Community 80 - "establishmentService.js"
Cohesion: 0.14
Nodes (8): EVENT_TYPES, METADATA_EXAMPLES, AuthCallback(), EDITABLE_FIELDS, ESTABLISHMENT_COLUMNS, normalizeEmails(), syncAuthorizedEmails(), EventLogger

### Community 81 - "adaptiveTestLogic.js"
Cohesion: 0.22
Nodes (7): FINAL_CALIBRATION, INITIAL_QUESTIONS, SECTOR_SPECIFIC_QUESTIONS, calculateMatches(), matchesKeywords(), METIER_ENRICHED_DATA, ROME_DOMAINS

### Community 82 - "MetierDetailPage.jsx"
Cohesion: 0.17
Nodes (21): CareerProgressionChart(), EducationRequirements(), JobMarketTrends(), SalaryComparisonChart(), SkillsDistributionPie(), SkillsRadarChart(), FeedbackStats(), FeedbackWidget() (+13 more)

### Community 83 - "CardTitle"
Cohesion: 0.13
Nodes (21): AdminLaunchControl(), calcCompletion(), DashboardOverview(), onActivate(), PROFILE_FIELDS, RIASEC_COLORS, RIASEC_LABELS, TestHistoryInline() (+13 more)

### Community 84 - "AnalyticsCharts.jsx"
Cohesion: 0.29
Nodes (5): COLORS, ComparisonBarChart(), SkillsRadarChart(), StudentDetailAnalysis(), TemporalComparisonTool()

### Community 85 - "CVUploadSection.jsx"
Cohesion: 0.13
Nodes (23): pdfjs-dist, CVImport(), EstablishmentLoginForm(), MetierErrorState(), CVDataReview(), CVUploadSection(), SetupGuide(), Alert (+15 more)

### Community 86 - "react-router-dom"
Cohesion: 0.12
Nodes (17): framer-motion, react-router-dom, AboutPage(), AuthLayout(), AuthTabs(), Footer(), categoryPageSEO(), FooterBackgroundGradient() (+9 more)

### Community 87 - "DiplomaSearch.jsx"
Cohesion: 0.35
Nodes (7): DiplomaGoals(), DiplomaSearch(), DiplomaSelector(), DiplomaService, formatDiplomaLevel(), getDiplomaColor(), LEVELS_OPTIONS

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
Cohesion: 0.22
Nodes (13): UserFilterComponent(), NotificationBell(), NotificationsSystem(), Command, CommandDialog(), CommandEmpty, CommandGroup, CommandInput (+5 more)

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 93 - "ProfilePage.jsx"
Cohesion: 0.27
Nodes (9): CARD_COLORS, CONSTRAINTS, INTERESTS, PillToggle(), ProfilePage(), StepProgress(), STEPS, STUDY_OPTIONS (+1 more)

### Community 94 - "employerSummary.js"
Cohesion: 0.27
Nodes (12): CompanyCard(), hiringLabel(), EmployerInfo(), EmployerLogo(), AlternanceJobCard(), bySiren, flush(), getEmployer() (+4 more)

### Community 95 - "navigation-menu.jsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 96 - "ImprovedSignupProgressBar.jsx"
Cohesion: 0.43
Nodes (3): ImprovedSignupProgressBar(), StepIndicatorCircle(), SIGNUP_STEPS

### Community 97 - "useToast"
Cohesion: 0.07
Nodes (40): EstablishmentLinkCard(), EnhancedQuestionCard(), AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminMonitoring(), AdminSupport(), AdminWiki() (+32 more)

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

### Community 103 - "AdminEstablishmentDashboard.jsx"
Cohesion: 0.23
Nodes (9): AdminEstablishmentDashboard(), ConnectionActivityChart(), DashboardStats(), StatCard(), EstablishmentInfo(), InfoRow(), InscriptionGrowthChart(), COLORS (+1 more)

### Community 104 - "careerStats.js"
Cohesion: 0.43
Nodes (4): TestFlowDebugger(), getCareerStats(), incrementAction(), reinforceCareer()

### Community 106 - "TestResultsPage.jsx"
Cohesion: 0.11
Nodes (21): AdaptiveTestInterface(), MetierLoadingSpinner(), DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel(), GROWTH_LABELS, MetierCard(), RIASEC_NAMES (+13 more)

### Community 107 - "StarMapCanvas.jsx"
Cohesion: 0.36
Nodes (7): HeroMapSection(), buildRoute(), layoutNodes(), PALETTE, seededRandom(), StarMapCanvas(), resize()

### Community 108 - "breadcrumb.jsx"
Cohesion: 0.25
Nodes (7): Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 109 - "LyceeDetailPage.jsx"
Cohesion: 0.18
Nodes (14): CATEGORY_STYLES, classifyFormation(), cleanFormationLabel(), detectFilieresFromText(), FORMATION_CATEGORIES, InfoRow(), LyceeDetailPage(), SECTEUR_KEYWORDS (+6 more)

### Community 110 - "PasswordGenerator.jsx"
Cohesion: 0.46
Nodes (4): PasswordGenerator(), copyToClipboard(), generateSecurePassword(), validatePassword()

### Community 111 - "carousel.jsx"
Cohesion: 0.39
Nodes (7): Carousel, CarouselContent, CarouselContext, CarouselItem, CarouselNext, CarouselPrevious, useCarousel()

### Community 112 - "empty.jsx"
Cohesion: 0.29
Nodes (7): Empty(), EmptyContent(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants, EmptyTitle()

### Community 114 - "HelpButton.jsx"
Cohesion: 0.43
Nodes (3): HELP_SECTIONS, HelpIcon(), HelpTooltip()

### Community 115 - "AdminGdprDocs.jsx"
Cohesion: 0.40
Nodes (5): AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS

### Community 116 - "MobileBottomNav.jsx"
Cohesion: 0.40
Nodes (5): EXPLORE_MENU, EXPLORE_PATHS, MobileBottomNav(), PROFILE_PATHS, startsWithAny()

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

### Community 128 - "EstablishmentDashboard.jsx"
Cohesion: 0.52
Nodes (6): downloadStudentsCsv(), EstablishmentDashboard(), formatDate(), fullName(), RIASEC_LABELS, StatCard()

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
Cohesion: 0.36
Nodes (3): CurrentPlanContent(), CurrentPlanSection(), SubscriptionErrorBoundary

### Community 134 - "FeaturedEmployers.jsx"
Cohesion: 0.70
Nodes (4): departmentOf(), EmployerTile(), FeaturedEmployers(), getFeaturedEmployers()

### Community 135 - "eventTracker.js"
Cohesion: 0.31
Nodes (4): NotificationContext, EventTracker, NotificationService, WeeklyReportService

### Community 136 - "LoginForm.jsx"
Cohesion: 0.90
Nodes (3): FormInput, LoginForm(), PasswordInput()

### Community 137 - "test-results/JobCard.jsx"
Cohesion: 0.70
Nodes (3): JobCard(), RecommendedJobs(), filterAndSortJobs()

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

### Community 153 - "TrainingsSection.jsx"
Cohesion: 0.67
Nodes (3): getJobFamily(), JOB_FAMILIES, TrainingsSection()

### Community 207 - "PrepareInterviewButton.jsx"
Cohesion: 0.36
Nodes (3): PrepareInterviewButton(), JobDetailApplication(), interviewPrefill

### Community 209 - "SettingsService.js"
Cohesion: 0.38
Nodes (4): AuditLoggingService, DEFAULT_SETTINGS, SettingsService, SettingsValidator

### Community 211 - "CleoWidget.jsx"
Cohesion: 0.11
Nodes (25): CleoPage, ContextPanel(), CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), ALL_FEATURES (+17 more)

## Knowledge Gaps
- **68 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `Card`, `App.jsx`, `Button`, `JobDetailPage.jsx`, `careerMatching.js`, `dependencies`, `cn`, `Input`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `package.json`, `HowItWorksPage.jsx`, `EnhancedJobFilters.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `EnhancedMetierCard.jsx`, `PersonalizedPlanPage.jsx`, `Label`, `CardDescription`, `DialogContent`, `Badge`, `InterviewPage.jsx`, `useAuth`, `ActualitesDetailPage.jsx`, `SignupFormValidation.js`, `LyceesPage.jsx`, `TabsList`, `Separator`, `AdminDashboard.jsx`, `MyDocumentsPage.jsx`, `InterviewPage.jsx`, `OffersFormationsPage.jsx`, `CleoSidebar.jsx`, `matchingUtils.js`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PreferencesRGPDPage.jsx`, `CVTemplate.jsx`, `Input`, `OverviewSection.jsx`, `MetiersExplorer.jsx`, `LandingHeroPage.jsx`, `auth/EnhancedSignupForm.jsx`, `LearningRoadmap.jsx`, `NotificationCenter.jsx`, `AdminDataRequests.jsx`, `HomePage.jsx`, `providerConfig.jsx`, `main.jsx`, `EnhancedFormationFilters.jsx`, `CVBuilderPage.jsx`, `AdminSettings.jsx`, `ActualitesPage.jsx`, `MarcheTravailCard.jsx`, `MetierMatcher.jsx`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `SecurityAuditPage.jsx`, `form.jsx`, `SortantsFormationCard.jsx`, `useJobFilters.js`, `establishmentService.js`, `MetierDetailPage.jsx`, `CardTitle`, `AnalyticsCharts.jsx`, `CVUploadSection.jsx`, `react-router-dom`, `DiplomaSearch.jsx`, `JobDetailDescription.jsx`, `JobDetailHero.jsx`, `UserFilterComponent.jsx`, `ProfilePage.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `useToast`, `chart.jsx`, `input-group.jsx`, `ResourcesPage.jsx`, `AdminEstablishmentDashboard.jsx`, `careerStats.js`, `TestResultsPage.jsx`, `StarMapCanvas.jsx`, `breadcrumb.jsx`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `HelpButton.jsx`, `AdminGdprDocs.jsx`, `MobileBottomNav.jsx`, `invokeEdge`, `WidgetErrorBoundary`, `EstablishmentDashboard.jsx`, `ResultsDisplay.jsx`, `SubscriptionErrorBoundary`, `FeaturedEmployers.jsx`, `eventTracker.js`, `LoginForm.jsx`, `test-results/JobCard.jsx`, `CleoPreferencesModal.jsx`, `ThemeContext.jsx`, `DynamicBackground.jsx`, `PageTransition.jsx`, `TrainingsSection.jsx`, `PrepareInterviewButton.jsx`, `CleoWidget.jsx`, `useEstablishmentAuth`?**
  _High betweenness centrality (0.248) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03702615339406406 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `Card`, `App.jsx`, `react`, `JobDetailPage.jsx`, `careerMatching.js`, `cn`, `Input`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `HowItWorksPage.jsx`, `EnhancedJobFilters.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `EnhancedMetierCard.jsx`, `PersonalizedPlanPage.jsx`, `Label`, `CardDescription`, `DialogContent`, `Badge`, `useAuth`, `ActualitesDetailPage.jsx`, `LyceesPage.jsx`, `TabsList`, `AdminDashboard.jsx`, `MyDocumentsPage.jsx`, `OffersFormationsPage.jsx`, `CleoSidebar.jsx`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PreferencesRGPDPage.jsx`, `CVTemplate.jsx`, `Input`, `OverviewSection.jsx`, `MetiersExplorer.jsx`, `LearningRoadmap.jsx`, `NotificationCenter.jsx`, `AdminDataRequests.jsx`, `HomePage.jsx`, `EnhancedFormationFilters.jsx`, `CVBuilderPage.jsx`, `AdminSettings.jsx`, `ActualitesPage.jsx`, `MetierMatcher.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `SecurityAuditPage.jsx`, `establishmentService.js`, `MetierDetailPage.jsx`, `CardTitle`, `CVUploadSection.jsx`, `react-router-dom`, `JobDetailHero.jsx`, `UserFilterComponent.jsx`, `ProfilePage.jsx`, `employerSummary.js`, `useToast`, `input-group.jsx`, `AdminEstablishmentDashboard.jsx`, `careerStats.js`, `ErrorBoundary`, `TestResultsPage.jsx`, `LyceeDetailPage.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `EstablishmentDashboard.jsx`, `SubscriptionErrorBoundary`, `LoginForm.jsx`, `test-results/JobCard.jsx`, `CleoPreferencesModal.jsx`, `TrainingsSection.jsx`, `PrepareInterviewButton.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `Card` be split into smaller, more focused modules?**
  _Cohesion score 0.07351351351351351 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `Card`, `react`, `Button`, `JobDetailPage.jsx`, `Input`, `EnhancedJobFilters.jsx`, `LearningPathPage.jsx`, `EnhancedMetierCard.jsx`, `Label`, `CardDescription`, `DialogContent`, `Badge`, `useAuth`, `TabsList`, `Separator`, `AdminDashboard.jsx`, `MyDocumentsPage.jsx`, `OffersFormationsPage.jsx`, `CleoSidebar.jsx`, `EstablishmentsTable.jsx`, `CVTemplate.jsx`, `Input`, `LearningRoadmap.jsx`, `NotificationCenter.jsx`, `providerConfig.jsx`, `EnhancedFormationFilters.jsx`, `CVBuilderPage.jsx`, `ChatInterface.jsx`, `form.jsx`, `MetierDetailPage.jsx`, `CardTitle`, `CVUploadSection.jsx`, `react-router-dom`, `DiplomaSearch.jsx`, `JobDetailHero.jsx`, `UserFilterComponent.jsx`, `ProfilePage.jsx`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `useToast`, `chart.jsx`, `input-group.jsx`, `breadcrumb.jsx`, `carousel.jsx`, `empty.jsx`, `BlogCarousel.jsx`, `HelpButton.jsx`, `MobileBottomNav.jsx`, `LoginForm.jsx`, `CleoPreferencesModal.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.03934357248053861 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.03734567901234568 - nodes in this community are weakly interconnected._