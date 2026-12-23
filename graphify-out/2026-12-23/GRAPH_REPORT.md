# Graph Report - cle-avenir  (2026-12-20)

## Corpus Check
- 978 files · ~456,695 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3450 nodes · 14517 edges · 207 communities (136 shown, 71 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 41 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7ab8d166`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- CardHeader
- App.jsx
- react
- providerConfig.jsx
- lucide-react
- careerMatching.js
- dependencies
- cn
- Input
- riasecMatchingAlgorithm.js
- AnimatedItem
- package.json
- framer-motion
- SectorFilterEnhanced.jsx
- JobExplorer.jsx
- LearningPathPage.jsx
- react-router-dom
- PersonalizedPlanPage.jsx
- Label
- CurrentPlanSection.jsx
- DialogContent
- Card
- InterviewPage.jsx
- button.jsx
- ActualitesDetailPage.jsx
- SignupFormValidation.js
- MetierDetailPage.jsx
- button.jsx
- Separator
- useToast
- MyDocumentsPage.jsx
- LyceeDetailPage.jsx
- PageHelmet
- CleoSidebar.jsx
- matchingUtils.js
- AnalyticsDashboard.jsx
- realDataServices.test.js
- install-missing-components.js
- EstablishmentsTable.jsx
- CookiePolicyPage.jsx
- AdminDashboard.jsx
- CVTemplate.jsx
- useDebounce
- card.jsx
- Button
- LandingHeroPage.jsx
- SignupPage.jsx
- CleoWidget.jsx
- selection-mode-script.js
- ast-utils.js
- RecommendationsSection.jsx
- EnhancedMetierCard.jsx
- HomePage.jsx
- components.json
- toaster.jsx
- react-helmet-async
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- ScrollArea
- devDependencies
- CVBuilderPage.jsx
- useAuth
- recharts
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- activityService.js
- metierRecommendationService.js
- menubar.jsx
- ChatInterface.jsx
- ProfileResultsPage.jsx
- metierScoringService.js
- useCVExtraction.js
- form.jsx
- emailService.js
- validateSignupForm.js
- SortantsFormationCard.jsx
- useJobFilters.js
- Cleo.jsx
- adaptiveTestLogic.js
- EnhancedJobFilters.jsx
- DashboardOverview.jsx
- AnalyticsCharts.jsx
- CVUploadSection.jsx
- FormationDetailsPanel.jsx
- JobDetailDescription.jsx
- JobDetailPage.jsx
- securityService.js
- constellationNodes.js
- NotificationPreferences.jsx
- careerProfileEmbeddingsService.js
- CVManagement.jsx
- carousel.jsx
- navigation-menu.jsx
- ImprovedSignupProgressBar.jsx
- ui/use-toast.js
- chart.jsx
- input-group.jsx
- ResourcesPage.jsx
- educationApi.js
- monitoringService.js
- AdminTests.jsx
- careerStats.js
- ErrorBoundary
- TestResultsPage.jsx
- sections/TestResultsSection.jsx
- DiplomaSearch.jsx
- EstablishmentForm.jsx
- PasswordGenerator.jsx
- AdminGdprDocs.jsx
- EstablishmentLoginForm.jsx
- CleoPage.jsx
- PersistenceContext.jsx
- formationService.js
- MobileBottomNav.jsx
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- BlogCarousel.jsx
- dimensions.js
- CleoProfileWidget.jsx
- invoiceService.js
- planService.js
- semanticMatchingErrorHandler.js
- empty.jsx
- scripts
- ProfileResults.jsx
- SubscriptionDebugPanel.jsx
- eventTracker.js
- ThemeContext.jsx
- EstablishmentDashboard.jsx
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- NotificationContext.jsx
- semanticSearchService.js
- RGPDCompliance.js
- LearningRoadmap.jsx
- textToSpeechService.js
- DynamicBackground.jsx
- PageTransition.jsx
- web-vitals
- coverLetterTemplates.js
- expandedQuestions.js
- DashboardPage.jsx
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
- GestionCookiesPage.jsx
- ParentalConsentPage.jsx
- UpgradePlan.jsx
- bcryptjs
- @dnd-kit/sortable@^8.0.0
- @dnd-kit/utilities@^3.2.2
- jspdf
- mammoth
- query-string@^9.0.0
- @radix-ui/react-accordion
- @radix-ui/react-context-menu
- @radix-ui/react-label
- @radix-ui/react-progress
- @radix-ui/react-slider
- @radix-ui/react-toast
- react-dom
- @supabase/supabase-js
- tailwind-merge
- terser@^5.37.0
- @vercel/analytics
- @vercel/speed-insights

## God Nodes (most connected - your core abstractions)
1. `react` - 626 edges
2. `Button` - 583 edges
3. `lucide-react` - 465 edges
4. `cn()` - 394 edges
5. `Card` - 373 edges
6. `CardContent` - 336 edges
7. `useToast()` - 262 edges
8. `Badge()` - 258 edges
9. `customSupabaseClient` - 220 edges
10. `CardHeader` - 209 edges

## Surprising Connections (you probably didn't know these)
- `CookieConsent()` --calls--> `Button`  [EXTRACTED]
  src/components/CookieConsent.jsx → src/components/ui/button.jsx
- `DashboardPage()` --calls--> `Dashboard()`  [EXTRACTED]
  src/pages/DashboardPage.jsx → src/components/Dashboard.jsx
- `BlurredMetierCard()` --calls--> `Button`  [EXTRACTED]
  src/components/adaptive-test/BlurredMetierCard.jsx → src/components/ui/button.jsx
- `CleoModeSelector()` --calls--> `cn()`  [EXTRACTED]
  src/components/cleo/CleoModeSelector.jsx → src/lib/utils.js
- `SuggestedFormations()` --calls--> `Button`  [EXTRACTED]
  src/components/dashboard/SuggestedFormations.jsx → src/components/ui/button.jsx

## Import Cycles
- None detected.

## Communities (207 total, 71 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.04
Nodes (36): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+28 more)

### Community 1 - "CardHeader"
Cohesion: 0.09
Nodes (35): EstablishmentLinkCard(), AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminMonitoring(), AdminOverview(), AdminSettings(), ActionButton() (+27 more)

### Community 2 - "App.jsx"
Cohesion: 0.04
Nodes (81): AboutPage, AccountPage, ActionPlanPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers, AdminSettingsPage, AdminWeightAuditPage (+73 more)

### Community 3 - "react"
Cohesion: 0.07
Nodes (10): react, BlurredMatches(), UnlockCTA(), BlogLoadingState(), SkeletonBlogCard(), CookieConsent(), ErrorState(), MyPlanPage() (+2 more)

### Community 4 - "providerConfig.jsx"
Cohesion: 0.18
Nodes (10): StripeProvider(), NotificationProvider(), PersistenceProvider(), AuthProvider(), CartContext, CartProvider(), GlobalProviderErrorBoundary, isThirdPartyError() (+2 more)

### Community 5 - "lucide-react"
Cohesion: 0.09
Nodes (31): lucide-react, CareerCard(), CareerDetails(), ProfileSnapshot(), AIInsightsWidget(), FilterSummary(), InstitutionCard(), formationDetailSEO() (+23 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.08
Nodes (49): AdaptiveTestResults(), ResultsHeader(), RecommendedJobs(), quickMatchTest(), testCareerMatching(), buildReasons(), cacheGet(), cacheSet() (+41 more)

### Community 7 - "dependencies"
Cohesion: 0.04
Nodes (51): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0 (+43 more)

### Community 8 - "cn"
Cohesion: 0.05
Nodes (60): QuestionChoice(), EstablishmentMenu(), MenuItem(), BlogCard, ImageLoader(), Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem (+52 more)

### Community 9 - "Input"
Cohesion: 0.11
Nodes (39): MetierForm(), EstablishmentFilters(), AdminTestsFilters(), AlternanceFilters(), jobCategories, levels, locations, BlogSearch() (+31 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.07
Nodes (31): CAREERS, questions, generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains(), buildRawCareerVectorFromROME(), scoreROME() (+23 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.09
Nodes (43): AudienceSection(), SEGMENTS, B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection(), HeroMapSection() (+35 more)

### Community 12 - "package.json"
Cohesion: 0.05
Nodes (40): embla-carousel-react@^8.6.0, input-otp@^1.4.2, @radix-ui/react-alert-dialog@^1.0.5, @radix-ui/react-checkbox@^1.0.4, @radix-ui/react-collapsible@^1.1.12, @radix-ui/react-dialog@^1.1.15, @radix-ui/react-dropdown-menu@^2.0.5, @radix-ui/react-hover-card@^1.1.15 (+32 more)

### Community 13 - "framer-motion"
Cohesion: 0.05
Nodes (31): framer-motion, SuggestedFormations(), categories, FAQCategories(), FAQHero(), FAQSearch(), classics, moderns (+23 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.10
Nodes (34): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), FormationCard(), FormationFilters(), ParcoursupDetailsModal(), SectorFilterEnhanced(), FAQ() (+26 more)

### Community 15 - "JobExplorer.jsx"
Cohesion: 0.08
Nodes (41): PrepareInterviewButton(), CompanyCard(), hiringLabel(), CompanySectorFilter(), SECTORS, EmployerInfo(), EmployerLogo(), departmentOf() (+33 more)

### Community 16 - "LearningPathPage.jsx"
Cohesion: 0.36
Nodes (9): ActivityCard(), ActivityPlayer(), CleoAvatar(), CleoVoiceStep(), FillBlank(), getDailyTip(), LearningPathPage(), MatchingGame() (+1 more)

### Community 17 - "react-router-dom"
Cohesion: 0.16
Nodes (19): Breadcrumbs(), routeNameMap, Dashboard(), DashboardSidebar(), Skeleton(), useNavigation(), AccountPage(), contractLabel() (+11 more)

### Community 18 - "PersonalizedPlanPage.jsx"
Cohesion: 0.10
Nodes (32): MetierLoadingSpinner(), FormationPathSection(), Title(), ProgressionSection(), SUBTITLES, ACTION_BASE, buildSublabel(), getActionsForStatus() (+24 more)

### Community 19 - "Label"
Cohesion: 0.18
Nodes (15): ColorSettings(), GeneralSettings(), LanguageSettings(), MaintenanceSettings(), AuthModal(), BugReportToggle(), EducationSection(), INTERESTS_LIST (+7 more)

### Community 20 - "CurrentPlanSection.jsx"
Cohesion: 0.31
Nodes (3): CurrentPlanContent(), CurrentPlanSection(), SubscriptionErrorBoundary

### Community 21 - "DialogContent"
Cohesion: 0.21
Nodes (23): ShareResults(), AdminGdprOps(), AdminOpsCenter(), EstablishmentModal(), UserManagement(), BugReportButton(), BugReportDialog(), GoalEditor() (+15 more)

### Community 22 - "Card"
Cohesion: 0.07
Nodes (41): UserProfilePreview(), AdminSupport(), EstablishmentStats(), StatCard(), ContextPanel(), CleoQuiz(), InteractiveComparison(), RecommendationCarousel() (+33 more)

### Community 23 - "InterviewPage.jsx"
Cohesion: 0.11
Nodes (16): InterviewResults(), scoreColor(), icons, InterviewSetup(), QUESTION_COUNTS, LiveInterview(), InterviewPage(), aiInterviewService (+8 more)

### Community 24 - "button.jsx"
Cohesion: 0.09
Nodes (28): CleoAnalytics(), CustomTooltip(), CleoUpgradePrompt(), AICoachWidget(), ClusterAnalysisComponent(), DataDeletionRequest(), MetierRatingComponent(), SkeletonRating() (+20 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.11
Nodes (29): ActualitesDetailPage, ActualitesPage, MetaTags(), CURATED_ARTICLES, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard() (+21 more)

### Community 26 - "SignupFormValidation.js"
Cohesion: 0.32
Nodes (8): useSignupForm(), SignupService, validateDateOfBirth(), validateEmail(), validateEstablishmentCode(), validatePassword(), validatePhone(), validateStep()

### Community 27 - "MetierDetailPage.jsx"
Cohesion: 0.16
Nodes (15): OnisepCard(), metierDetailSEO(), mockMetiers, ExpandableList(), FormattedText(), getRiasecData(), MetierDetailPage(), toSafeArray() (+7 more)

### Community 28 - "button.jsx"
Cohesion: 0.18
Nodes (24): EstablishmentEditForm(), AdminTestsDetailModal(), TestGateModal(), ActivityCard(), CleoActivitySystem(), CVForm(), SavedItems(), FavoritesSection() (+16 more)

### Community 29 - "Separator"
Cohesion: 0.08
Nodes (31): class-variance-authority, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, Field(), FieldContent(), FieldDescription() (+23 more)

### Community 30 - "useToast"
Cohesion: 0.17
Nodes (39): date-fns, EnhancedQuestionCard(), AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), AdminBlog(), AdminDataRequests() (+31 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.05
Nodes (53): AdminEstablishmentDashboard(), ConnectionActivityChart(), DashboardStats(), StatCard(), EstablishmentInfo(), InfoRow(), InscriptionGrowthChart(), COLORS (+45 more)

### Community 32 - "LyceeDetailPage.jsx"
Cohesion: 0.08
Nodes (28): TYPE_BADGE, TYPE_ICON, TYPE_ICON_BG, CATEGORY_STYLES, classifyFormation(), cleanFormationLabel(), detectFilieresFromText(), FORMATION_CATEGORIES (+20 more)

### Community 33 - "PageHelmet"
Cohesion: 0.09
Nodes (29): react-helmet-async, AboutPage(), Blog(), BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Footer() (+21 more)

### Community 34 - "CleoSidebar.jsx"
Cohesion: 0.15
Nodes (21): AdminTestsExport(), CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences(), SectionTitle(), ToggleRow() (+13 more)

### Community 35 - "matchingUtils.js"
Cohesion: 0.13
Nodes (15): advancedMatchingService, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility(), calculateValueAlignment(), detectContradictions(), detectRandomness() (+7 more)

### Community 36 - "AnalyticsDashboard.jsx"
Cohesion: 0.09
Nodes (33): AnalyticsDashboard(), DetailedStatisticsPanel(), FilterBar(), SearchBar(), UserFilterComponent(), CareerExplorationTab(), CareerFamilyAnalysisTab(), CareerRecommendationsTab() (+25 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.15
Nodes (14): adaptiveTestQuestions, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, realBlogDataService, realCareerDataService, realEstablishmentDataService, realFormationDataService (+6 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.05
Nodes (36): EDIT_MODE_STYLES, POPUP_STYLES, __dirname, __filename, inlineEditDevPlugin(), auditor, __dirname, DIST_DIR (+28 more)

### Community 39 - "EstablishmentsTable.jsx"
Cohesion: 0.13
Nodes (16): EstablishmentsTable(), TestCompletionIndicator(), AdminBadge(), AdminButton(), BadgesWidget(), Pagination(), PaginationContent, PaginationEllipsis() (+8 more)

### Community 40 - "CookiePolicyPage.jsx"
Cohesion: 0.29
Nodes (6): CookiePreferences(), LegalLayout(), navItems, ConditionsGeneralesPage(), CookiePolicyPage(), PolitiqueConfidentialitePage()

### Community 41 - "AdminDashboard.jsx"
Cohesion: 0.13
Nodes (25): AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard(), AdminDashboardLoader(), AdminDataRequests, AdminEstablishments, AdminGdprDocs (+17 more)

### Community 42 - "CVTemplate.jsx"
Cohesion: 0.13
Nodes (20): uuid@^14.0.1, uuid, CVErrorBoundary, CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2() (+12 more)

### Community 43 - "useDebounce"
Cohesion: 0.14
Nodes (10): CleoModeSelector(), modes, fetchCommunes(), LocationFilter(), CityAutocomplete(), EstablishmentSearch(), InstitutionSearchSplit(), useDebounce() (+2 more)

### Community 44 - "card.jsx"
Cohesion: 0.16
Nodes (13): TestProgressBar(), AdminLaunchControl(), MetierMatcher(), ProfileCompletionChecklist(), ProfileSynthesis(), TestResultsSection(), FeedbackStats(), FeedbackWidget() (+5 more)

### Community 45 - "Button"
Cohesion: 0.12
Nodes (33): ALLOWED_TYPES, BlogForm(), FormationForm(), OffreForm(), AdminUsers(), AdminWiki(), PlusIcon(), AuthorizedEmails() (+25 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.12
Nodes (20): LandingHeroPage, MaintenancePage, MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings() (+12 more)

### Community 47 - "SignupPage.jsx"
Cohesion: 0.22
Nodes (15): EnhancedSignupForm(), ImprovedSignupProgressBar(), ParentalConsentModal(), SignupProgress(), steps, GoogleIcon(), UnifiedSignupStep1(), UnifiedSignupStep2() (+7 more)

### Community 48 - "CleoWidget.jsx"
Cohesion: 0.14
Nodes (18): CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), ALL_FEATURES, PRICE_MODES, STRIPE_MODES (+10 more)

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.10
Nodes (24): @babel/generator@^7.26.3, __dirname, __filename, selectionModePlugin(), COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename (+16 more)

### Community 51 - "RecommendationsSection.jsx"
Cohesion: 0.24
Nodes (8): DIMENSION_LABELS, ConfidenceIndicator(), InsightsSection(), RecommendationGroup(), RecommendationsSection(), MATCHING_CONFIG, getConfidenceLevel(), getConfidenceRecommendation()

### Community 52 - "EnhancedMetierCard.jsx"
Cohesion: 0.22
Nodes (14): TopMatches(), EnhancedMetierCard(), formatSalaryLabel(), RomeBadge(), SalaryBadge(), SectorBadge(), getMetierIconConfig(), MetierCardIcon() (+6 more)

### Community 53 - "HomePage.jsx"
Cohesion: 0.15
Nodes (18): HomePage, ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage(), NewsPreview, Reveal() (+10 more)

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 55 - "toaster.jsx"
Cohesion: 0.19
Nodes (11): Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport, SafeToastProvider() (+3 more)

### Community 56 - "react-helmet-async"
Cohesion: 0.13
Nodes (11): App(), CookiesPreferencesPage, StructuredData(), endDrag(), findScroller(), installDragScroll(), rootElement, CookiesPreferencesPage() (+3 more)

### Community 57 - "gtmTracking.js"
Cohesion: 0.21
Nodes (19): enqueue(), flushGtmQueue(), flushQueue(), getGtag(), hasAnalyticsConsent(), isBrowser(), _queue, safeNumber() (+11 more)

### Community 58 - "services/matchingAlgorithm.js"
Cohesion: 0.19
Nodes (18): applyCriteriaMultiplier(), calculateAdvancedMatching(), calculateConfidence(), calculateDemandScore(), calculateGrowthScore(), calculateHybridScore(), calculateRIASECScore(), calculateStabilityScore() (+10 more)

### Community 59 - "edit-mode-script.js"
Cohesion: 0.22
Nodes (17): ALLOWED_PARENT_ORIGINS, createDisabledTooltip(), disableEditMode(), enableEditMode(), findDisabledElementAtPoint(), findEditableElementAtPoint(), getParentOrigin(), handleDisabledElementHover() (+9 more)

### Community 60 - "ScrollArea"
Cohesion: 0.18
Nodes (14): AdminSidebar(), AVAILABLE_DISTANCES, AVAILABLE_LEVELS, AVAILABLE_SECTORS, AVAILABLE_TYPES, EnhancedFormationFilters(), EnhancedJobFilters(), SheetContent (+6 more)

### Community 61 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+25 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.26
Nodes (12): CompactPreview(), CVFormDataManager(), CVTemplateGallery(), FloatingActionBar(), FormFieldGroup(), AccordionSection(), MobileFormLayout(), PreviewToggle() (+4 more)

### Community 63 - "useAuth"
Cohesion: 0.07
Nodes (30): react-router-dom, BlurredMetierCard(), AuthLayout(), AuthTabs(), EnhancedSignupForm(), INTERESTS_LIST, FormInput, LoginForm() (+22 more)

### Community 64 - "recharts"
Cohesion: 0.12
Nodes (13): recharts, COLORS, EstablishmentCharts(), mockActivityData, mockFormationData, mockGrowthData, StatsGrid(), FormationStatistiques() (+5 more)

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

### Community 70 - "menubar.jsx"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 71 - "ChatInterface.jsx"
Cohesion: 0.28
Nodes (11): ChatInterface(), MessageBubble(), CleoAvatar(), ChoiceGroup(), ComparisonCard(), RealityCheck(), RiskAlert(), CleoActionPlan() (+3 more)

### Community 72 - "ProfileResultsPage.jsx"
Cohesion: 0.27
Nodes (11): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, computeProfile(), computeProfileCode(), computeProfileMeta() (+3 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "useCVExtraction.js"
Cohesion: 0.28
Nodes (9): pdfjs-dist@^3.11.174, pdfjs-dist, useCVExtraction(), cvParserService, extractStructuredCVData(), validateCVData(), extractTextFromPDF(), getPdfWorkerStatus() (+1 more)

### Community 75 - "form.jsx"
Cohesion: 0.25
Nodes (9): @radix-ui/react-slot, FormControl, FormDescription, FormFieldContext, FormItem, FormItemContext, FormLabel, FormMessage (+1 more)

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
Cohesion: 0.43
Nodes (4): calculateDistance(), deg2rad(), filterFormationsByLocation(), NOMINATIM_API_URL

### Community 80 - "Cleo.jsx"
Cohesion: 0.25
Nodes (9): Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CTACard(), FormationCards(), MetierCards(), QuickActions() (+1 more)

### Community 81 - "adaptiveTestLogic.js"
Cohesion: 0.22
Nodes (7): FINAL_CALIBRATION, INITIAL_QUESTIONS, SECTOR_SPECIFIC_QUESTIONS, calculateMatches(), matchesKeywords(), METIER_ENRICHED_DATA, ROME_DOMAINS

### Community 82 - "EnhancedJobFilters.jsx"
Cohesion: 0.30
Nodes (8): FilterPanel(), CONTRACT_TYPES, ContractTypeFilter(), EXPERIENCE_LEVELS, ExperienceFilter(), RemoteWorkFilter(), ResetFiltersButton(), Checkbox

### Community 83 - "DashboardOverview.jsx"
Cohesion: 0.20
Nodes (8): calcCompletion(), DashboardOverview(), onActivate(), PROFILE_FIELDS, RIASEC_COLORS, RIASEC_LABELS, TestHistoryInline(), WidgetErrorBoundary

### Community 84 - "AnalyticsCharts.jsx"
Cohesion: 0.29
Nodes (5): COLORS, ComparisonBarChart(), SkillsRadarChart(), StudentDetailAnalysis(), TemporalComparisonTool()

### Community 85 - "CVUploadSection.jsx"
Cohesion: 0.36
Nodes (9): MetierErrorState(), CVUploadSection(), SetupGuide(), Alert, AlertDescription, AlertTitle, alertVariants, cvStorageService (+1 more)

### Community 86 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 87 - "JobDetailDescription.jsx"
Cohesion: 0.33
Nodes (9): COLOR_CLASSES, getSectionMeta(), isBulletLine(), isSectionHeader(), JobDetailDescription(), parsePlainText(), SECTION_META, SectionBlock() (+1 more)

### Community 88 - "JobDetailPage.jsx"
Cohesion: 0.16
Nodes (21): getJobFamily(), JOB_FAMILIES, TrainingsSection(), JobDetailHero(), JobDetailSummary(), SummaryItem(), jobDetailSEO(), JobDetailPage() (+13 more)

### Community 89 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 90 - "constellationNodes.js"
Cohesion: 0.15
Nodes (12): buildRoute(), layoutNodes(), PALETTE, seededRandom(), resize(), constellationNodes, formationLabels, formationNodes (+4 more)

### Community 91 - "NotificationPreferences.jsx"
Cohesion: 0.41
Nodes (6): AdaptiveOrientationTest(), AdaptiveQuestion(), ThemeSettings(), NotificationPreferences(), RadioGroup, RadioGroupItem

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 93 - "CVManagement.jsx"
Cohesion: 0.26
Nodes (9): CVManagement(), ACCESS_ERRORS, AUTH_ERRORS, claimAccess(), EstablishmentAuthContext, EstablishmentAuthProvider(), translate(), useSafeToast() (+1 more)

### Community 94 - "carousel.jsx"
Cohesion: 0.39
Nodes (7): Carousel, CarouselContent, CarouselContext, CarouselItem, CarouselNext, CarouselPrevious, useCarousel()

### Community 95 - "navigation-menu.jsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 97 - "ui/use-toast.js"
Cohesion: 0.11
Nodes (18): AlternanceCard(), AlternanceFinder(), Goals(), ProfileSummaryWidget(), OverviewSection(), StatsGrid(), LocationFilter(), CompanyCard() (+10 more)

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

### Community 103 - "AdminTests.jsx"
Cohesion: 0.22
Nodes (11): HELP_SECTIONS, AdminTests(), AdminTestsSummaryCards(), SummaryCard(), AdminTestsVisualization(), COLORS, DIM_LABELS, getTestView() (+3 more)

### Community 104 - "careerStats.js"
Cohesion: 0.43
Nodes (4): TestFlowDebugger(), getCareerStats(), incrementAction(), reinforceCareer()

### Community 106 - "TestResultsPage.jsx"
Cohesion: 0.09
Nodes (23): AdaptiveTestInterface(), DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel(), GROWTH_LABELS, MetierCard(), RIASEC_NAMES, ScoreBar() (+15 more)

### Community 107 - "sections/TestResultsSection.jsx"
Cohesion: 0.38
Nodes (6): TestResultsSection(), ProfileExplanation(), RiasecProfileChart(), RIASEC_DESCRIPTIONS, generateMatchReason(), getTopDimensions()

### Community 108 - "DiplomaSearch.jsx"
Cohesion: 0.36
Nodes (6): DiplomaSearch(), DiplomaSelector(), DiplomaService, formatDiplomaLevel(), getDiplomaColor(), LEVELS_OPTIONS

### Community 109 - "EstablishmentForm.jsx"
Cohesion: 0.40
Nodes (5): EtablissementsTab(), AdminEstablishments(), EstablishmentCodeManager(), EstablishmentForm(), EstablishmentCodeGenerator

### Community 110 - "PasswordGenerator.jsx"
Cohesion: 0.46
Nodes (4): PasswordGenerator(), copyToClipboard(), generateSecurePassword(), validatePassword()

### Community 111 - "AdminGdprDocs.jsx"
Cohesion: 0.40
Nodes (5): AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS

### Community 112 - "EstablishmentLoginForm.jsx"
Cohesion: 0.33
Nodes (5): EstablishmentLoginForm(), useEstablishmentAuth(), ProtectedEstablishmentRoute(), EstablishmentLoginPage(), validateEstablishmentForm()

### Community 113 - "CleoPage.jsx"
Cohesion: 0.29
Nodes (5): ChatInterface, CleoPage(), CleoProfileBuilder, cleoEngine, interviewPrefill

### Community 114 - "PersistenceContext.jsx"
Cohesion: 0.33
Nodes (4): PersistenceContext, handleError(), KEYS, StorageManager

### Community 115 - "formationService.js"
Cohesion: 0.31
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

### Community 124 - "BlogCarousel.jsx"
Cohesion: 0.36
Nodes (4): BlogCarousel(), ImageOptimizer(), faqBlogArticles, getImageUrl()

### Community 125 - "dimensions.js"
Cohesion: 0.50
Nodes (4): createEmptyVector(), DIMENSION_KEYS, DIMENSIONS, normalizeVector()

### Community 126 - "CleoProfileWidget.jsx"
Cohesion: 0.36
Nodes (4): CleoProfileWidget(), cleoResponseService, cleoService, ProfilingService

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "empty.jsx"
Cohesion: 0.29
Nodes (7): Empty(), EmptyContent(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants, EmptyTitle()

### Community 132 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, eslint, lint, preview, seo:audit

### Community 133 - "ProfileResults.jsx"
Cohesion: 0.52
Nodes (4): ActionPlanSection(), FeatureGate(), ProfileResults(), FEATURES

### Community 134 - "SubscriptionDebugPanel.jsx"
Cohesion: 0.38
Nodes (4): SubscriptionDebugPanel(), getDisplayPlanName(), PLAN_DISPLAY_NAMES, PLAN_TYPES

### Community 135 - "eventTracker.js"
Cohesion: 0.38
Nodes (3): EventTracker, NotificationService, WeeklyReportService

### Community 137 - "EstablishmentDashboard.jsx"
Cohesion: 0.52
Nodes (6): downloadStudentsCsv(), EstablishmentDashboard(), formatDate(), fullName(), RIASEC_LABELS, StatCard()

### Community 139 - "competenciesService.js"
Cohesion: 0.50
Nodes (3): competenciesService, HARD_SKILLS_DICT, SOFT_SKILLS_DICT

### Community 140 - "emailTemplates.js"
Cohesion: 0.67
Nodes (3): emailTemplates, escapeAttr(), escapeHtml()

### Community 142 - "NotificationContext.jsx"
Cohesion: 0.47
Nodes (3): NotificationBell(), NotificationContext, useNotifications()

### Community 145 - "RGPDCompliance.js"
Cohesion: 0.83
Nodes (3): getConsentRequirements(), isEUUser(), validateConsent()

### Community 146 - "LearningRoadmap.jsx"
Cohesion: 0.47
Nodes (5): getStatus(), LearningRoadmap(), RoadmapNode(), STATUS_NODE, TYPE_ICON

### Community 148 - "DynamicBackground.jsx"
Cohesion: 0.50
Nodes (3): DynamicBackground(), ORBS, SCROLL_PALETTES

### Community 149 - "PageTransition.jsx"
Cohesion: 0.50
Nodes (3): PageTransition(), reducedVariants, variants

### Community 150 - "web-vitals"
Cohesion: 0.67
Nodes (3): web-vitals@^4.2.4, web-vitals, reportWebVitals()

## Knowledge Gaps
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `CardHeader`, `App.jsx`, `providerConfig.jsx`, `lucide-react`, `careerMatching.js`, `dependencies`, `cn`, `Input`, `AnimatedItem`, `package.json`, `framer-motion`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `react-router-dom`, `PersonalizedPlanPage.jsx`, `Label`, `CurrentPlanSection.jsx`, `DialogContent`, `Card`, `InterviewPage.jsx`, `button.jsx`, `ActualitesDetailPage.jsx`, `SignupFormValidation.js`, `MetierDetailPage.jsx`, `button.jsx`, `Separator`, `useToast`, `MyDocumentsPage.jsx`, `LyceeDetailPage.jsx`, `PageHelmet`, `CleoSidebar.jsx`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `CookiePolicyPage.jsx`, `AdminDashboard.jsx`, `CVTemplate.jsx`, `useDebounce`, `card.jsx`, `Button`, `LandingHeroPage.jsx`, `SignupPage.jsx`, `CleoWidget.jsx`, `RecommendationsSection.jsx`, `EnhancedMetierCard.jsx`, `HomePage.jsx`, `toaster.jsx`, `react-helmet-async`, `ScrollArea`, `CVBuilderPage.jsx`, `useAuth`, `recharts`, `MarcheTravailCard.jsx`, `metierRecommendationService.js`, `menubar.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `useCVExtraction.js`, `form.jsx`, `SortantsFormationCard.jsx`, `useJobFilters.js`, `Cleo.jsx`, `EnhancedJobFilters.jsx`, `DashboardOverview.jsx`, `AnalyticsCharts.jsx`, `CVUploadSection.jsx`, `FormationDetailsPanel.jsx`, `JobDetailDescription.jsx`, `JobDetailPage.jsx`, `securityService.js`, `constellationNodes.js`, `NotificationPreferences.jsx`, `CVManagement.jsx`, `carousel.jsx`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `ui/use-toast.js`, `chart.jsx`, `input-group.jsx`, `ResourcesPage.jsx`, `AdminTests.jsx`, `careerStats.js`, `ErrorBoundary`, `TestResultsPage.jsx`, `sections/TestResultsSection.jsx`, `DiplomaSearch.jsx`, `EstablishmentForm.jsx`, `PasswordGenerator.jsx`, `AdminGdprDocs.jsx`, `EstablishmentLoginForm.jsx`, `CleoPage.jsx`, `PersistenceContext.jsx`, `MobileBottomNav.jsx`, `BlogCarousel.jsx`, `CleoProfileWidget.jsx`, `ProfileResults.jsx`, `SubscriptionDebugPanel.jsx`, `ThemeContext.jsx`, `EstablishmentDashboard.jsx`, `NotificationContext.jsx`, `LearningRoadmap.jsx`, `DynamicBackground.jsx`, `PageTransition.jsx`, `DashboardPage.jsx`, `GestionCookiesPage.jsx`, `ParentalConsentPage.jsx`, `UpgradePlan.jsx`?**
  _High betweenness centrality (0.248) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03528468323977546 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `CardHeader`, `App.jsx`, `react`, `lucide-react`, `careerMatching.js`, `cn`, `Input`, `AnimatedItem`, `framer-motion`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `react-router-dom`, `PersonalizedPlanPage.jsx`, `Label`, `CurrentPlanSection.jsx`, `DialogContent`, `Card`, `button.jsx`, `ActualitesDetailPage.jsx`, `MetierDetailPage.jsx`, `button.jsx`, `useToast`, `MyDocumentsPage.jsx`, `LyceeDetailPage.jsx`, `PageHelmet`, `CleoSidebar.jsx`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `CookiePolicyPage.jsx`, `AdminDashboard.jsx`, `CVTemplate.jsx`, `useDebounce`, `card.jsx`, `SignupPage.jsx`, `CleoWidget.jsx`, `RecommendationsSection.jsx`, `EnhancedMetierCard.jsx`, `react-helmet-async`, `ScrollArea`, `CVBuilderPage.jsx`, `useAuth`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `Cleo.jsx`, `EnhancedJobFilters.jsx`, `DashboardOverview.jsx`, `CVUploadSection.jsx`, `JobDetailPage.jsx`, `NotificationPreferences.jsx`, `CVManagement.jsx`, `carousel.jsx`, `ui/use-toast.js`, `input-group.jsx`, `careerStats.js`, `ErrorBoundary`, `TestResultsPage.jsx`, `sections/TestResultsSection.jsx`, `EstablishmentForm.jsx`, `EstablishmentLoginForm.jsx`, `BlogCarousel.jsx`, `CleoProfileWidget.jsx`, `ProfileResults.jsx`, `SubscriptionDebugPanel.jsx`, `EstablishmentDashboard.jsx`, `LearningRoadmap.jsx`, `ParentalConsentPage.jsx`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `CardHeader` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `customSupabaseClient.js`, `CardHeader`, `App.jsx`, `react`, `careerMatching.js`, `dependencies`, `cn`, `Input`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `package.json`, `framer-motion`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `LearningPathPage.jsx`, `react-router-dom`, `PersonalizedPlanPage.jsx`, `Label`, `CurrentPlanSection.jsx`, `DialogContent`, `Card`, `InterviewPage.jsx`, `button.jsx`, `ActualitesDetailPage.jsx`, `MetierDetailPage.jsx`, `button.jsx`, `useToast`, `MyDocumentsPage.jsx`, `LyceeDetailPage.jsx`, `PageHelmet`, `CleoSidebar.jsx`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `CookiePolicyPage.jsx`, `AdminDashboard.jsx`, `CVTemplate.jsx`, `useDebounce`, `card.jsx`, `Button`, `LandingHeroPage.jsx`, `SignupPage.jsx`, `CleoWidget.jsx`, `RecommendationsSection.jsx`, `EnhancedMetierCard.jsx`, `HomePage.jsx`, `toaster.jsx`, `react-helmet-async`, `ScrollArea`, `CVBuilderPage.jsx`, `useAuth`, `recharts`, `MarcheTravailCard.jsx`, `menubar.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `SortantsFormationCard.jsx`, `Cleo.jsx`, `EnhancedJobFilters.jsx`, `DashboardOverview.jsx`, `CVUploadSection.jsx`, `FormationDetailsPanel.jsx`, `JobDetailDescription.jsx`, `JobDetailPage.jsx`, `NotificationPreferences.jsx`, `CVManagement.jsx`, `carousel.jsx`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `ui/use-toast.js`, `ResourcesPage.jsx`, `AdminTests.jsx`, `careerStats.js`, `ErrorBoundary`, `TestResultsPage.jsx`, `sections/TestResultsSection.jsx`, `DiplomaSearch.jsx`, `EstablishmentForm.jsx`, `PasswordGenerator.jsx`, `AdminGdprDocs.jsx`, `EstablishmentLoginForm.jsx`, `CleoPage.jsx`, `MobileBottomNav.jsx`, `BlogCarousel.jsx`, `CleoProfileWidget.jsx`, `ProfileResults.jsx`, `SubscriptionDebugPanel.jsx`, `EstablishmentDashboard.jsx`, `NotificationContext.jsx`, `LearningRoadmap.jsx`, `ParentalConsentPage.jsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04467084639498432 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06507936507936508 - nodes in this community are weakly interconnected._