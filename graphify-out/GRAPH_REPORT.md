# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 984 files · ~459,196 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3475 nodes · 14625 edges · 209 communities (138 shown, 71 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 45 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c505af2f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- CardHeader
- App.jsx
- react
- providerConfig.jsx
- framer-motion
- careerMatching.js
- dependencies
- cn
- Input
- riasecMatchingAlgorithm.js
- AnimatedItem
- package.json
- HowItWorksPage.jsx
- SectorFilterEnhanced.jsx
- JobExplorer.jsx
- LearningPathPage.jsx
- Dashboard.jsx
- PersonalizedPlanPage.jsx
- Input
- CardDescription
- DialogContent
- Card
- InterviewPage.jsx
- useAuth
- ActualitesDetailPage.jsx
- SignupFormValidation.js
- metierService.js
- TabsList
- Separator
- useToast
- MyDocumentsPage.jsx
- menubar.jsx
- PageHelmet
- CleoSidebar.jsx
- matchingUtils.js
- AnalyticsDashboard.jsx
- realDataServices.test.js
- install-missing-components.js
- EstablishmentsTable.jsx
- PreferencesRGPDPage.jsx
- AdminDashboard.jsx
- CVTemplate.jsx
- utils.js
- OverviewSection.jsx
- linkedData.js
- LandingHeroPage.jsx
- auth/EnhancedSignupForm.jsx
- CleoPage.jsx
- selection-mode-script.js
- ast-utils.js
- ScrollArea
- FAQPage.jsx
- HomePage.jsx
- components.json
- toaster.jsx
- main.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- EnhancedFormationFilters.jsx
- devDependencies
- CVBuilderPage.jsx
- AdminTests.jsx
- ActualitesPage.jsx
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- activityService.js
- metierRecommendationService.js
- CoverLetterRenderer.jsx
- ChatInterface.jsx
- ProfileResultsPage.jsx
- metierScoringService.js
- useCVExtraction.js
- form.jsx
- emailService.js
- validateSignupForm.js
- SortantsFormationCard.jsx
- useJobFilters.js
- establishmentService.js
- adaptiveTestLogic.js
- MetierDetailPage.jsx
- DashboardOverview.jsx
- AnalyticsCharts.jsx
- CVUploadSection.jsx
- FormationsPage.jsx
- DiplomaSearch.jsx
- JobDetailPage.jsx
- securityService.js
- constellationNodes.js
- UserFilterComponent.jsx
- careerProfileEmbeddingsService.js
- CVManagement.jsx
- employerSummary.js
- navigation-menu.jsx
- ImprovedSignupProgressBar.jsx
- Button
- chart.jsx
- input-group.jsx
- ResourcesPage.jsx
- educationApi.js
- monitoringService.js
- AdminEstablishmentDashboard.jsx
- careerStats.js
- ErrorBoundary
- TestResultsPage.jsx
- a4PdfExport.js
- AuthPage.jsx
- LyceeDetailPage.jsx
- PasswordGenerator.jsx
- carousel.jsx
- empty.jsx
- BlogCarousel.jsx
- PersistenceContext.jsx
- formationService.js
- MobileBottomNav.jsx
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- invokeEdge
- dimensions.js
- Cleo.jsx
- invoiceService.js
- EstablishmentDashboard.jsx
- semanticMatchingErrorHandler.js
- ResultsDisplay.jsx
- scripts
- SubscriptionErrorBoundary
- FeaturedEmployers.jsx
- eventTracker.js
- BlogLoadingState.jsx
- cvFormDataService.js
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- CleoPreferencesModal.jsx
- ThemeContext.jsx
- RGPDCompliance.js
- contextualRecommendationService.js
- semanticSearchService.js
- DynamicBackground.jsx
- PageTransition.jsx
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
- ParentalConsentPage.jsx
- @radix-ui/react-collapsible
- CVErrorBoundary
- bcryptjs
- @dnd-kit/core@^6.1.0
- @dnd-kit/utilities@^3.2.2
- jspdf
- mammoth
- embla-carousel-react
- @radix-ui/react-accordion
- @radix-ui/react-hover-card
- @radix-ui/react-navigation-menu
- @radix-ui/react-radio-group
- @radix-ui/react-tabs
- @sentry/react
- vaul@^1.1.2
- tailwind-merge
- @vercel/analytics
- interviewPrefill.js
- SettingsService.js
- CleoWidget.jsx
- useEstablishmentAuth
- useFormationFilters.js

## God Nodes (most connected - your core abstractions)
1. `react` - 630 edges
2. `Button` - 583 edges
3. `lucide-react` - 466 edges
4. `cn()` - 394 edges
5. `Card` - 375 edges
6. `CardContent` - 336 edges
7. `useToast()` - 264 edges
8. `Badge()` - 258 edges
9. `customSupabaseClient` - 216 edges
10. `CardHeader` - 209 edges

## Surprising Connections (you probably didn't know these)
- `AdaptiveOrientationTest()` --calls--> `AdaptiveQuestion()`  [EXTRACTED]
  src/components/AdaptiveOrientationTest.jsx → src/components/AdaptiveQuestion.jsx
- `fetchOnisepLycees()` --calls--> `invokeEdge()`  [EXTRACTED]
  src/services/onisepLyceeService.js → src/lib/edgeFunctions.js
- `ParentalConsentPage()` --calls--> `Button`  [EXTRACTED]
  src/pages/ParentalConsentPage.jsx → src/components/ui/button.jsx
- `ButtonGroupText()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/button-group.jsx → src/lib/utils.js
- `ItemActions()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/item.jsx → src/lib/utils.js

## Import Cycles
- None detected.

## Communities (209 total, 71 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.04
Nodes (35): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+27 more)

### Community 1 - "CardHeader"
Cohesion: 0.06
Nodes (56): recharts, TestProgressBar(), AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminLaunchControl(), AdminMonitoring(), AdminOverview() (+48 more)

### Community 2 - "App.jsx"
Cohesion: 0.05
Nodes (81): AboutPage, AccountPage, ActionPlanPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers, AdminSettingsPage, AdminWeightAuditPage (+73 more)

### Community 3 - "react"
Cohesion: 0.05
Nodes (19): lucide-react, react, BlurredMatches(), CareerCard(), CareerDetails(), UnlockCTA(), TYPE_BADGE, TYPE_ICON (+11 more)

### Community 4 - "providerConfig.jsx"
Cohesion: 0.18
Nodes (9): StripeProvider(), NotificationProvider(), AuthProvider(), CartContext, CartProvider(), GlobalProviderErrorBoundary, isThirdPartyError(), RootProviders() (+1 more)

### Community 5 - "framer-motion"
Cohesion: 0.14
Nodes (15): framer-motion, MarketTrends(), TrendCard(), steps, formationDetailSEO(), MagneticButton(), ForgotPasswordPage(), FormationCertification (+7 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.05
Nodes (65): AdaptiveTestResults(), ResultsHeader(), AdaptiveOrientationTest(), fetchAllMetiers(), MetierCard(), MetiersExplorer(), ProfileMetierMatcher(), CAREERS (+57 more)

### Community 7 - "dependencies"
Cohesion: 0.04
Nodes (52): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, cmdk@^1.1.1, date-fns@^4.1.0, @dnd-kit/sortable@^8.0.0, @emailjs/browser@^3.12.1 (+44 more)

### Community 8 - "cn"
Cohesion: 0.05
Nodes (65): EstablishmentMenu(), MenuItem(), BlogCard, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList (+57 more)

### Community 9 - "Input"
Cohesion: 0.10
Nodes (43): ALLOWED_TYPES, BlogForm(), MetierForm(), EstablishmentFilters(), AdminTestsFilters(), LanguageSettings(), AlternanceFilters(), jobCategories (+35 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.11
Nodes (26): generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains(), buildRawCareerVectorFromROME(), scoreROME(), DOMAIN_MAPPINGS, getDomainById() (+18 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.10
Nodes (37): AudienceSection(), SEGMENTS, B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection(), HeroMapSection() (+29 more)

### Community 12 - "package.json"
Cohesion: 0.05
Nodes (42): clsx@^2.1.1, @emotion/is-prop-valid@^1.2.1, query-string@^9.0.0, @radix-ui/react-aspect-ratio@^1.1.8, @radix-ui/react-checkbox@^1.0.4, @radix-ui/react-context-menu@^2.2.16, @radix-ui/react-dropdown-menu@^2.0.5, @radix-ui/react-label@^2.0.2 (+34 more)

### Community 13 - "HowItWorksPage.jsx"
Cohesion: 0.17
Nodes (13): classics, moderns, CTASection(), FiveSteps(), steps, ResultsSection(), stats, WhyChooseSection() (+5 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.16
Nodes (21): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), FormationFilters(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem (+13 more)

### Community 15 - "JobExplorer.jsx"
Cohesion: 0.25
Nodes (14): CompanySectorFilter(), SECTORS, JobCardSkeleton(), Pagination(), ResultsSummary(), ALL_SECTOR_ROMES, AlternanceTab(), CompaniesTab() (+6 more)

### Community 16 - "LearningPathPage.jsx"
Cohesion: 0.17
Nodes (12): ActivityCard(), ActivityPlayer(), CleoAvatar(), CleoVoiceStep(), FillBlank(), getDailyTip(), LearningPathPage(), MatchingGame() (+4 more)

### Community 17 - "Dashboard.jsx"
Cohesion: 0.19
Nodes (9): Dashboard(), DashboardSidebar(), NotificationBell(), useNotifications(), useNavigation(), useSubscriptionAccess(), DashboardPage(), AuthDebug (+1 more)

### Community 18 - "PersonalizedPlanPage.jsx"
Cohesion: 0.05
Nodes (59): TopMatches(), getJobFamily(), JOB_FAMILIES, TrainingsSection(), ImageLoader(), EnhancedMetierCard(), formatSalaryLabel(), RomeBadge() (+51 more)

### Community 19 - "Input"
Cohesion: 0.09
Nodes (46): AdaptiveQuestion(), FormationForm(), OffreForm(), ColorSettings(), GeneralSettings(), MaintenanceSettings(), ThemeSettings(), AuthModal() (+38 more)

### Community 20 - "CardDescription"
Cohesion: 0.10
Nodes (22): AdminTestsVisualization(), COLORS, CleoAnalytics(), CustomTooltip(), CleoUpgradePrompt(), DataDeletionRequest(), MetierRatingComponent(), SkeletonRating() (+14 more)

### Community 21 - "DialogContent"
Cohesion: 0.17
Nodes (28): ShareResults(), AdminGdprOps(), AdminOpsCenter(), AdminUsers(), ActionButton(), QuickActions(), EstablishmentModal(), UserManagement() (+20 more)

### Community 22 - "Card"
Cohesion: 0.06
Nodes (70): EstablishmentLinkCard(), AdaptiveTestInterface(), ProfileSnapshot(), UserProfilePreview(), AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS (+62 more)

### Community 23 - "InterviewPage.jsx"
Cohesion: 0.12
Nodes (15): InterviewResults(), scoreColor(), icons, InterviewSetup(), QUESTION_COUNTS, LiveInterview(), InterviewPage(), aiInterviewService (+7 more)

### Community 24 - "useAuth"
Cohesion: 0.12
Nodes (16): LoginForm(), PasswordInput(), CookieConsentBanner(), NotificationBell(), NotificationsSystem(), ProfileTest(), questionIcons, PopoverContent (+8 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.17
Nodes (20): ActualitesDetailPage, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard(), ArticleView(), buildKPIs(), CATEGORY_STYLES (+12 more)

### Community 26 - "SignupFormValidation.js"
Cohesion: 0.32
Nodes (8): useSignupForm(), SignupService, validateDateOfBirth(), validateEmail(), validateEstablishmentCode(), validatePassword(), validatePhone(), validateStep()

### Community 27 - "metierService.js"
Cohesion: 0.21
Nodes (7): mockMetiers, getCachedMetier(), isCacheExpired(), setCachedMetier(), metierService, RIASEC_LEXICON, romeApiService

### Community 28 - "TabsList"
Cohesion: 0.20
Nodes (19): AdminSettings(), AuthorizedEmails(), EstablishmentEditForm(), useSettingsNotifications(), SavedItems(), FavoritesSection(), IdealJobSection(), CareerFamilyDetailModal() (+11 more)

### Community 29 - "Separator"
Cohesion: 0.10
Nodes (24): class-variance-authority@^0.7.1, @radix-ui/react-slot@^1.0.2, class-variance-authority, @radix-ui/react-slot, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants (+16 more)

### Community 30 - "useToast"
Cohesion: 0.22
Nodes (30): date-fns, AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), AdminBlog(), AdminDataRequests(), STATUS_CONFIG (+22 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.32
Nodes (15): SettingsImportExport(), DeleteAccountSection(), RgpdDataExport(), AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter() (+7 more)

### Community 32 - "menubar.jsx"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 33 - "PageHelmet"
Cohesion: 0.12
Nodes (20): AboutPage(), Blog(), BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Breadcrumbs(), routeNameMap (+12 more)

### Community 34 - "CleoSidebar.jsx"
Cohesion: 0.19
Nodes (15): AdminTestsExport(), CleoSidebar(), relativeDate(), Header(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel (+7 more)

### Community 35 - "matchingUtils.js"
Cohesion: 0.13
Nodes (15): advancedMatchingService, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility(), calculateValueAlignment(), detectContradictions(), detectRandomness() (+7 more)

### Community 36 - "AnalyticsDashboard.jsx"
Cohesion: 0.18
Nodes (20): AnalyticsDashboard(), DetailedStatisticsPanel(), FilterBar(), SearchBar(), RecommendationList(), CareerExplorationTab(), CareerFamilyAnalysisTab(), CareerRecommendationsTab() (+12 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.12
Nodes (17): adaptiveTestQuestions, CURATED_ARTICLES, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, CATEGORIES, newsService, realBlogDataService (+9 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.05
Nodes (36): EDIT_MODE_STYLES, POPUP_STYLES, __dirname, __filename, inlineEditDevPlugin(), auditor, __dirname, DIST_DIR (+28 more)

### Community 39 - "EstablishmentsTable.jsx"
Cohesion: 0.13
Nodes (17): ActionButton(), EstablishmentsTable(), TestCompletionIndicator(), AdminBadge(), AdminButton(), BadgesWidget(), Pagination(), PaginationContent (+9 more)

### Community 40 - "PreferencesRGPDPage.jsx"
Cohesion: 0.20
Nodes (14): CookiePreferences(), DynamicLegalContent(), useLegalDocument(), CookiePolicyPage(), PreferencesRGPDPage(), colorMap, LCard(), LegalPage() (+6 more)

### Community 41 - "AdminDashboard.jsx"
Cohesion: 0.12
Nodes (27): AdminSidebar(), AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard(), AdminDashboardLoader(), AdminDataRequests, AdminEstablishments (+19 more)

### Community 42 - "CVTemplate.jsx"
Cohesion: 0.24
Nodes (15): CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2(), CVTemplate3(), CVTemplate4(), CVTemplate5() (+7 more)

### Community 43 - "utils.js"
Cohesion: 0.11
Nodes (14): QuestionChoice(), HELP_SECTIONS, CleoModeSelector(), modes, LocationFilter(), normalize(), EstablishmentSearch(), HelpIcon() (+6 more)

### Community 44 - "OverviewSection.jsx"
Cohesion: 0.42
Nodes (5): Goals(), MetierMatcher(), ProfileSummaryWidget(), OverviewSection(), StatsGrid()

### Community 45 - "linkedData.js"
Cohesion: 0.27
Nodes (11): ParcoursupDetailsModal(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers(), getLinksForFormation() (+3 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.12
Nodes (20): LandingHeroPage, MaintenancePage, MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings() (+12 more)

### Community 47 - "auth/EnhancedSignupForm.jsx"
Cohesion: 0.47
Nodes (3): EnhancedSignupForm(), INTERESTS_LIST, SignupForm()

### Community 48 - "CleoPage.jsx"
Cohesion: 0.21
Nodes (12): ActivityCard(), CleoActivitySystem(), getStatus(), LearningRoadmap(), RoadmapNode(), STATUS_NODE, TYPE_ICON, LoadingFallback() (+4 more)

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.10
Nodes (24): @babel/generator@^7.26.3, __dirname, __filename, selectionModePlugin(), COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename (+16 more)

### Community 51 - "ScrollArea"
Cohesion: 0.25
Nodes (10): formatTimeAgo(), getIconForType(), NotificationCenter(), NotificationList(), CareerModal(), ScrollArea, ScrollBar, DOMAIN_SALARY (+2 more)

### Community 52 - "FAQPage.jsx"
Cohesion: 0.24
Nodes (6): categories, FAQCategories(), FAQHero(), FAQSearch(), faqData, FAQPage()

### Community 53 - "HomePage.jsx"
Cohesion: 0.12
Nodes (21): CLEO_POSES, CleoMascot(), ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage(), NewsPreview (+13 more)

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 55 - "toaster.jsx"
Cohesion: 0.19
Nodes (11): Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport, SafeToastProvider() (+3 more)

### Community 56 - "main.jsx"
Cohesion: 0.23
Nodes (7): ConsentGatedAnalytics(), endDrag(), findScroller(), installDragScroll(), rootElement, consentManager, cookieService

### Community 57 - "gtmTracking.js"
Cohesion: 0.21
Nodes (19): enqueue(), flushGtmQueue(), flushQueue(), getGtag(), hasAnalyticsConsent(), isBrowser(), _queue, safeNumber() (+11 more)

### Community 58 - "services/matchingAlgorithm.js"
Cohesion: 0.18
Nodes (19): applyCriteriaMultiplier(), calculateAdvancedMatching(), calculateConfidence(), calculateDemandScore(), calculateGrowthScore(), calculateHybridScore(), calculateRIASECScore(), calculateStabilityScore() (+11 more)

### Community 59 - "edit-mode-script.js"
Cohesion: 0.22
Nodes (17): ALLOWED_PARENT_ORIGINS, createDisabledTooltip(), disableEditMode(), enableEditMode(), findDisabledElementAtPoint(), findEditableElementAtPoint(), getParentOrigin(), handleDisabledElementHover() (+9 more)

### Community 60 - "EnhancedFormationFilters.jsx"
Cohesion: 0.13
Nodes (24): FilterPanel(), AVAILABLE_DISTANCES, AVAILABLE_LEVELS, AVAILABLE_SECTORS, AVAILABLE_TYPES, EnhancedFormationFilters(), EnhancedJobFilters(), FilterPanel() (+16 more)

### Community 61 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+25 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.29
Nodes (11): CompactPreview(), CVTemplateGallery(), FloatingActionBar(), FormFieldGroup(), AccordionSection(), MobileFormLayout(), PreviewToggle(), SectionManager() (+3 more)

### Community 63 - "AdminTests.jsx"
Cohesion: 0.41
Nodes (7): AdminTests(), AdminTestsDetailModal(), AdminTestsSummaryCards(), SummaryCard(), DIM_LABELS, getTestView(), HelpButton()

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

### Community 68 - "activityService.js"
Cohesion: 0.19
Nodes (11): LOCAL_ACTIVITY_CATALOG, activityService, DIMENSION_LABELS, DOMAIN_TO_SKILL_TAGS, learningPathService, RIASEC_SKILL_MAP, localActivityProgress, readAll() (+3 more)

### Community 69 - "metierRecommendationService.js"
Cohesion: 0.18
Nodes (12): useMetierFeedback(), metierFeedbackService, DIM_LABELS, LIGHT_FIELDS, loadCatalogue(), METIER_FIELDS, metierRecommendationService, romeService (+4 more)

### Community 70 - "CoverLetterRenderer.jsx"
Cohesion: 0.29
Nodes (11): CoverLetterRenderer(), CoverLetterTemplate1(), CoverLetterTemplate2(), CoverLetterTemplate3(), CoverLetterTemplate4(), CoverLetterTemplate5(), CoverLetterTemplate6(), CoverLetterTemplate7() (+3 more)

### Community 71 - "ChatInterface.jsx"
Cohesion: 0.22
Nodes (13): ChatInterface(), MessageBubble(), CleoAvatar(), ChoiceGroup(), ComparisonCard(), RealityCheck(), RiskAlert(), CleoActionPlan() (+5 more)

### Community 72 - "ProfileResultsPage.jsx"
Cohesion: 0.24
Nodes (13): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, clearTestProgress(), computeProfile(), computeProfileCode() (+5 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "useCVExtraction.js"
Cohesion: 0.27
Nodes (11): pdfjs-dist, CVDataReview(), CVUploadSection(), useCVExtraction(), cvStorageService, extractStructuredCVData(), validateCVData(), extractTextFromPDF() (+3 more)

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
Cohesion: 0.13
Nodes (8): EVENT_TYPES, METADATA_EXAMPLES, EDITABLE_FIELDS, ESTABLISHMENT_COLUMNS, EstablishmentService, normalizeEmails(), syncAuthorizedEmails(), EventLogger

### Community 81 - "adaptiveTestLogic.js"
Cohesion: 0.22
Nodes (7): FINAL_CALIBRATION, INITIAL_QUESTIONS, SECTOR_SPECIFIC_QUESTIONS, calculateMatches(), matchesKeywords(), METIER_ENRICHED_DATA, ROME_DOMAINS

### Community 82 - "MetierDetailPage.jsx"
Cohesion: 0.10
Nodes (28): CareerProgressionChart(), EducationRequirements(), JobMarketTrends(), SalaryComparisonChart(), SkillsDistributionPie(), SkillsRadarChart(), StatsGrid(), FeedbackWidget() (+20 more)

### Community 83 - "DashboardOverview.jsx"
Cohesion: 0.20
Nodes (8): calcCompletion(), DashboardOverview(), onActivate(), PROFILE_FIELDS, RIASEC_COLORS, RIASEC_LABELS, TestHistoryInline(), WidgetErrorBoundary

### Community 84 - "AnalyticsCharts.jsx"
Cohesion: 0.29
Nodes (5): COLORS, ComparisonBarChart(), SkillsRadarChart(), StudentDetailAnalysis(), TemporalComparisonTool()

### Community 85 - "CVUploadSection.jsx"
Cohesion: 0.22
Nodes (12): CVImport(), EstablishmentLoginForm(), MetierErrorState(), SetupGuide(), Alert, AlertDescription, AlertTitle, alertVariants (+4 more)

### Community 86 - "FormationsPage.jsx"
Cohesion: 0.11
Nodes (21): react-router-dom, Footer(), Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct() (+13 more)

### Community 87 - "DiplomaSearch.jsx"
Cohesion: 0.36
Nodes (6): DiplomaSearch(), DiplomaSelector(), DiplomaService, formatDiplomaLevel(), getDiplomaColor(), LEVELS_OPTIONS

### Community 88 - "JobDetailPage.jsx"
Cohesion: 0.11
Nodes (26): PrepareInterviewButton(), JobDetailApplication(), JobDetailCompanyInfo(), COLOR_CLASSES, getSectionMeta(), isBulletLine(), isSectionHeader(), JobDetailDescription() (+18 more)

### Community 89 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 90 - "constellationNodes.js"
Cohesion: 0.24
Nodes (6): constellationNodes, formationLabels, formationNodes, metierNodes, jobsDatabase, TRAIT_MAPPING

### Community 91 - "UserFilterComponent.jsx"
Cohesion: 0.27
Nodes (14): UserFilterComponent(), MessagingSystem(), Avatar, AvatarFallback, AvatarImage, Command, CommandDialog(), CommandEmpty (+6 more)

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 93 - "CVManagement.jsx"
Cohesion: 0.33
Nodes (7): ACCESS_ERRORS, AUTH_ERRORS, claimAccess(), EstablishmentAuthContext, EstablishmentAuthProvider(), translate(), useSafeToast()

### Community 94 - "employerSummary.js"
Cohesion: 0.27
Nodes (12): CompanyCard(), hiringLabel(), EmployerInfo(), EmployerLogo(), AlternanceJobCard(), bySiren, flush(), getEmployer() (+4 more)

### Community 95 - "navigation-menu.jsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 97 - "Button"
Cohesion: 0.08
Nodes (44): BlurredMetierCard(), EnhancedQuestionCard(), EtablissementsTab(), AdminEstablishments(), EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentForm(), AlternanceCard() (+36 more)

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
Cohesion: 0.29
Nodes (4): TestFlowDebugger(), getCareerStats(), incrementAction(), reinforceCareer()

### Community 106 - "TestResultsPage.jsx"
Cohesion: 0.08
Nodes (26): MetierLoadingSpinner(), DIMENSION_LABELS, ConfidenceIndicator(), InsightsSection(), DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel(), GROWTH_LABELS (+18 more)

### Community 107 - "a4PdfExport.js"
Cohesion: 0.42
Nodes (6): collectTextLines(), exportA4Pdf(), mountOffscreenCopy(), toEncodable(), exportCoverLetterPDF(), exportCVPDF()

### Community 108 - "AuthPage.jsx"
Cohesion: 0.50
Nodes (4): AuthLayout(), AuthTabs(), AuthPage(), authStyles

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

### Community 114 - "PersistenceContext.jsx"
Cohesion: 0.31
Nodes (5): PersistenceContext, PersistenceProvider(), handleError(), KEYS, StorageManager

### Community 115 - "formationService.js"
Cohesion: 0.27
Nodes (4): formationService, queueRequest(), RequestQueue, requestQueueService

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
Cohesion: 0.36
Nodes (7): matchesKeywords(), norm(), useAlternanceSearch(), useCompanySearch(), invokeEdge(), wait(), getFormationById()

### Community 125 - "dimensions.js"
Cohesion: 0.50
Nodes (4): createEmptyVector(), DIMENSION_KEYS, DIMENSIONS, normalizeVector()

### Community 126 - "Cleo.jsx"
Cohesion: 0.19
Nodes (11): Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CleoProfileWidget(), CTACard(), MetierCards(), Timeline() (+3 more)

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

### Community 134 - "FeaturedEmployers.jsx"
Cohesion: 0.70
Nodes (4): departmentOf(), EmployerTile(), FeaturedEmployers(), getFeaturedEmployers()

### Community 135 - "eventTracker.js"
Cohesion: 0.31
Nodes (4): NotificationContext, EventTracker, NotificationService, WeeklyReportService

### Community 137 - "cvFormDataService.js"
Cohesion: 0.33
Nodes (5): uuid@^14.0.1, uuid, cvFormDataService, cvSaveService, isValidUUID()

### Community 139 - "competenciesService.js"
Cohesion: 0.50
Nodes (3): competenciesService, HARD_SKILLS_DICT, SOFT_SKILLS_DICT

### Community 140 - "emailTemplates.js"
Cohesion: 0.67
Nodes (3): emailTemplates, escapeAttr(), escapeHtml()

### Community 142 - "CleoPreferencesModal.jsx"
Cohesion: 0.26
Nodes (10): CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences(), SectionTitle(), ToggleRow(), RGPDPreferences() (+2 more)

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

### Community 186 - "ParentalConsentPage.jsx"
Cohesion: 0.17
Nodes (4): GestionCookiesPage, ParentalConsentPage, UpgradePlan, ParentalConsentPage()

### Community 209 - "SettingsService.js"
Cohesion: 0.38
Nodes (4): AuditLoggingService, DEFAULT_SETTINGS, SettingsService, SettingsValidator

### Community 211 - "CleoWidget.jsx"
Cohesion: 0.14
Nodes (18): CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), ALL_FEATURES, FEATURES, PRICE_MODES (+10 more)

## Knowledge Gaps
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `CardHeader`, `App.jsx`, `providerConfig.jsx`, `framer-motion`, `careerMatching.js`, `dependencies`, `cn`, `Input`, `AnimatedItem`, `package.json`, `HowItWorksPage.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `Dashboard.jsx`, `PersonalizedPlanPage.jsx`, `Input`, `CardDescription`, `DialogContent`, `Card`, `InterviewPage.jsx`, `useAuth`, `ActualitesDetailPage.jsx`, `SignupFormValidation.js`, `metierService.js`, `TabsList`, `Separator`, `useToast`, `MyDocumentsPage.jsx`, `menubar.jsx`, `PageHelmet`, `CleoSidebar.jsx`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PreferencesRGPDPage.jsx`, `AdminDashboard.jsx`, `CVTemplate.jsx`, `utils.js`, `OverviewSection.jsx`, `linkedData.js`, `LandingHeroPage.jsx`, `auth/EnhancedSignupForm.jsx`, `CleoPage.jsx`, `ScrollArea`, `FAQPage.jsx`, `HomePage.jsx`, `toaster.jsx`, `main.jsx`, `EnhancedFormationFilters.jsx`, `CVBuilderPage.jsx`, `AdminTests.jsx`, `ActualitesPage.jsx`, `MarcheTravailCard.jsx`, `metierRecommendationService.js`, `CoverLetterRenderer.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `useCVExtraction.js`, `form.jsx`, `SortantsFormationCard.jsx`, `useJobFilters.js`, `establishmentService.js`, `MetierDetailPage.jsx`, `DashboardOverview.jsx`, `AnalyticsCharts.jsx`, `CVUploadSection.jsx`, `FormationsPage.jsx`, `DiplomaSearch.jsx`, `JobDetailPage.jsx`, `securityService.js`, `UserFilterComponent.jsx`, `CVManagement.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `Button`, `chart.jsx`, `input-group.jsx`, `ResourcesPage.jsx`, `AdminEstablishmentDashboard.jsx`, `TestResultsPage.jsx`, `AuthPage.jsx`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `PersistenceContext.jsx`, `MobileBottomNav.jsx`, `invokeEdge`, `Cleo.jsx`, `EstablishmentDashboard.jsx`, `ResultsDisplay.jsx`, `FeaturedEmployers.jsx`, `eventTracker.js`, `BlogLoadingState.jsx`, `CleoPreferencesModal.jsx`, `ThemeContext.jsx`, `DynamicBackground.jsx`, `PageTransition.jsx`, `ParentalConsentPage.jsx`, `CleoWidget.jsx`, `useEstablishmentAuth`, `useFormationFilters.js`?**
  _High betweenness centrality (0.224) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.038241493526046375 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `customSupabaseClient.js`, `CardHeader`, `App.jsx`, `framer-motion`, `careerMatching.js`, `dependencies`, `cn`, `Input`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `package.json`, `HowItWorksPage.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `Dashboard.jsx`, `PersonalizedPlanPage.jsx`, `Input`, `CardDescription`, `DialogContent`, `Card`, `InterviewPage.jsx`, `useAuth`, `ActualitesDetailPage.jsx`, `TabsList`, `useToast`, `MyDocumentsPage.jsx`, `menubar.jsx`, `PageHelmet`, `CleoSidebar.jsx`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PreferencesRGPDPage.jsx`, `AdminDashboard.jsx`, `CVTemplate.jsx`, `utils.js`, `OverviewSection.jsx`, `linkedData.js`, `LandingHeroPage.jsx`, `auth/EnhancedSignupForm.jsx`, `CleoPage.jsx`, `ScrollArea`, `FAQPage.jsx`, `HomePage.jsx`, `toaster.jsx`, `EnhancedFormationFilters.jsx`, `CVBuilderPage.jsx`, `AdminTests.jsx`, `ActualitesPage.jsx`, `MarcheTravailCard.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `useCVExtraction.js`, `SortantsFormationCard.jsx`, `establishmentService.js`, `MetierDetailPage.jsx`, `DashboardOverview.jsx`, `CVUploadSection.jsx`, `FormationsPage.jsx`, `DiplomaSearch.jsx`, `JobDetailPage.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `Button`, `ResourcesPage.jsx`, `AdminEstablishmentDashboard.jsx`, `TestResultsPage.jsx`, `AuthPage.jsx`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `MobileBottomNav.jsx`, `Cleo.jsx`, `EstablishmentDashboard.jsx`, `ResultsDisplay.jsx`, `FeaturedEmployers.jsx`, `BlogLoadingState.jsx`, `CleoPreferencesModal.jsx`, `ParentalConsentPage.jsx`, `CleoWidget.jsx`, `useEstablishmentAuth`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `CardHeader` be split into smaller, more focused modules?**
  _Cohesion score 0.05692883895131086 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `CardHeader`, `App.jsx`, `react`, `framer-motion`, `careerMatching.js`, `cn`, `Input`, `AnimatedItem`, `HowItWorksPage.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `Dashboard.jsx`, `PersonalizedPlanPage.jsx`, `Input`, `CardDescription`, `DialogContent`, `Card`, `useAuth`, `ActualitesDetailPage.jsx`, `TabsList`, `useToast`, `MyDocumentsPage.jsx`, `PageHelmet`, `CleoSidebar.jsx`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PreferencesRGPDPage.jsx`, `AdminDashboard.jsx`, `utils.js`, `OverviewSection.jsx`, `linkedData.js`, `CleoPage.jsx`, `ScrollArea`, `FAQPage.jsx`, `HomePage.jsx`, `EnhancedFormationFilters.jsx`, `CVBuilderPage.jsx`, `ActualitesPage.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `useCVExtraction.js`, `establishmentService.js`, `MetierDetailPage.jsx`, `DashboardOverview.jsx`, `CVUploadSection.jsx`, `FormationsPage.jsx`, `JobDetailPage.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `input-group.jsx`, `AdminEstablishmentDashboard.jsx`, `careerStats.js`, `ErrorBoundary`, `TestResultsPage.jsx`, `LyceeDetailPage.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `Cleo.jsx`, `EstablishmentDashboard.jsx`, `SubscriptionErrorBoundary`, `CleoPreferencesModal.jsx`, `ParentalConsentPage.jsx`, `CVErrorBoundary`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.045442395081529 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05034324942791762 - nodes in this community are weakly interconnected._