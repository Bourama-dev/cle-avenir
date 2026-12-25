# Graph Report - cle-avenir  (2026-12-25)

## Corpus Check
- 994 files · ~465,398 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3570 nodes · 14978 edges · 207 communities (137 shown, 70 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cdde9355`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- Separator
- App.jsx
- cn
- Label
- utils.js
- careerMatching.js
- CardContent
- useToast
- Label
- riasecMatchingAlgorithm.js
- Button
- package.json
- sidebar.jsx
- SectorFilterEnhanced.jsx
- AnimatedSection.jsx
- button.jsx
- Header.jsx
- EnhancedJobFilters.jsx
- AnalyticsDashboard.jsx
- TabsList
- EstablishmentDashboard.jsx
- Card
- InterviewPage.jsx
- Progress
- ActualitesDetailPage.jsx
- AnimatedItem
- establishments/dashboard/QuickActions.jsx
- providerConfig.jsx
- CookieConsentBanner.jsx
- ui/use-toast.js
- MyDocumentsPage.jsx
- toaster.jsx
- JobDetailPage.jsx
- SupabaseAuthContext.jsx
- FAQPage.jsx
- markdownUtils.jsx
- realDataServices.test.js
- install-missing-components.js
- EstablishmentActions.jsx
- PrivacyPage.jsx
- NotificationContext.jsx
- HomePage.jsx
- ProfilePage.jsx
- AdminGdprDocs.jsx
- react-router-dom
- LandingHeroPage.jsx
- framer-motion
- Dashboard.jsx
- selection-mode-script.js
- ast-utils.js
- EstablishmentAuthContext.jsx
- ChatInterface.jsx
- geoService.js
- components.json
- vite.config.js
- EnhancedMetierCard.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- useDebounce
- devDependencies
- CVTemplate.jsx
- FormationPathSection.jsx
- JobExplorer.jsx
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- MetiersExplorer.jsx
- metierRecommendationService.js
- FormationDetailsPanel.jsx
- CleoWidget.jsx
- TestPage.jsx
- metierScoringService.js
- react
- form.jsx
- HowItWorksPage.jsx
- validateSignupForm.js
- carousel.jsx
- ResultsSection.jsx
- OrientationAnalytics.jsx
- adaptiveTestLogic.js
- activityService.js
- securityService.js
- employerSummary.js
- linkedData.js
- PersonalizedPlanPage.jsx
- LyceeDetailPage.jsx
- personalized-plan/RecommendedMetiersSection.jsx
- test-results/CareerCard.jsx
- ThemeContext.jsx
- UserFilterComponent.jsx
- careerProfileEmbeddingsService.js
- dependencies
- LearningPathPage.jsx
- @emotion/is-prop-valid@^1.2.1
- MobileBottomNav.jsx
- metierService.js
- chart.jsx
- MarketTrends.jsx
- educationApi.js
- monitoringService.js
- NotificationContext.jsx
- invokeEdge
- ErrorBoundary
- TestResultsPage.jsx
- input-group.jsx
- @radix-ui/react-collapsible
- jspdf
- PasswordGenerator.jsx
- Cleo.jsx
- react-helmet-async
- BlogCarousel.jsx
- TestFlowDebugger.jsx
- formationService.js
- LearningRoadmap.jsx
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- PersistenceContext.jsx
- dimensions.js
- WidgetErrorBoundary
- invoiceService.js
- .sendEmail
- semanticMatchingErrorHandler.js
- SignupPage.jsx
- scripts
- AuthPage.jsx
- CVUploadSection.jsx
- useEstablishmentAuth
- constellationNodes.js
- onisepLyceeService.js
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- @radix-ui/react-accordion
- navigation-menu.jsx
- RGPDCompliance.js
- matchingUtils.js
- @radix-ui/react-avatar
- EstablishmentActivationService.js
- testResultsUtils.js
- web-vitals
- coverLetterTemplates.js
- expandedQuestions.js
- ImprovedSignupProgressBar.jsx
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
- ResourcesPage.jsx
- @radix-ui/react-toggle-group@^1.1.11
- react-hook-form
- SortantsFormationCard.jsx
- contextualRecommendationService.js
- vaul@^1.1.2
- RecommendedActionsSection.jsx
- auth/EnhancedSignupForm.jsx
- @sentry/react
- @vercel/analytics
- @vercel/speed-insights
- FormInput.jsx
- UnifiedSignupStep5.jsx
- planService.js
- @dnd-kit/sortable@^8.0.0
- mammoth
- query-string@^9.0.0
- @radix-ui/react-radio-group
- semanticSearchService.js
- @stripe/react-stripe-js@^2.3.1

## God Nodes (most connected - your core abstractions)
1. `react` - 632 edges
2. `Button` - 586 edges
3. `lucide-react` - 467 edges
4. `cn()` - 394 edges
5. `Card` - 377 edges
6. `CardContent` - 336 edges
7. `useToast()` - 266 edges
8. `Badge()` - 258 edges
9. `customSupabaseClient` - 217 edges
10. `CardHeader` - 211 edges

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

## Communities (207 total, 70 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.04
Nodes (34): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService, EstablishmentCareerRecommendationsService (+26 more)

### Community 1 - "Separator"
Cohesion: 0.10
Nodes (22): class-variance-authority, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, FieldSeparator(), Item(), ItemActions() (+14 more)

### Community 2 - "App.jsx"
Cohesion: 0.03
Nodes (99): AboutPage, AccountPage, ActionPlanPage, ActualitesDetailPage, ActualitesPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers (+91 more)

### Community 3 - "cn"
Cohesion: 0.05
Nodes (52): QuestionChoice(), EstablishmentMenu(), MenuItem(), BlogCard, Calendar(), CalendarDayButton(), ContextMenuCheckboxItem, ContextMenuContent (+44 more)

### Community 4 - "Label"
Cohesion: 0.11
Nodes (25): AdaptiveOrientationTest(), AdaptiveQuestion(), ColorSettings(), GeneralSettings(), LanguageSettings(), MaintenanceSettings(), ThemeSettings(), AuthModal() (+17 more)

### Community 5 - "utils.js"
Cohesion: 0.16
Nodes (12): HELP_SECTIONS, EstablishmentStats(), StatCard(), CleoModeSelector(), modes, ImageLoader(), HelpButton(), HelpIcon() (+4 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.08
Nodes (49): AdaptiveTestResults(), ResultsHeader(), RecommendedJobs(), quickMatchTest(), testCareerMatching(), buildReasons(), cacheGet(), cacheSet() (+41 more)

### Community 7 - "CardContent"
Cohesion: 0.05
Nodes (76): recharts, AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminMonitoring(), AdminOverview(), EstablishmentActions(), COLORS (+68 more)

### Community 8 - "useToast"
Cohesion: 0.07
Nodes (91): date-fns, ShareResults(), AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), EtablissementsTab(), AdminBlog() (+83 more)

### Community 9 - "Label"
Cohesion: 0.10
Nodes (48): ALLOWED_TYPES, BlogForm(), FormationForm(), MetierForm(), OffreForm(), EstablishmentFilters(), AdminTestsFilters(), AlternanceFilters() (+40 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.07
Nodes (34): questionIcons, CAREERS, questions, generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains(), buildRawCareerVectorFromROME() (+26 more)

### Community 11 - "Button"
Cohesion: 0.08
Nodes (68): EstablishmentLinkCard(), EnhancedQuestionCard(), AdminLogs(), AdminOpsCenter(), AdminSettings(), AdminSupport(), AdminWiki(), AuthorizedEmails() (+60 more)

### Community 12 - "package.json"
Cohesion: 0.05
Nodes (42): clsx@^2.1.1, @dnd-kit/utilities@^3.2.2, embla-carousel-react@^8.6.0, input-otp@^1.4.2, @radix-ui/react-context-menu@^2.2.16, @radix-ui/react-dropdown-menu@^2.0.5, @radix-ui/react-navigation-menu@^1.2.14, @radix-ui/react-popover@^1.1.15 (+34 more)

### Community 13 - "sidebar.jsx"
Cohesion: 0.10
Nodes (23): SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader (+15 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.13
Nodes (25): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem, AccordionTrigger (+17 more)

### Community 15 - "AnimatedSection.jsx"
Cohesion: 0.16
Nodes (22): B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FEATURES, SolutionFeaturesSection(), features, WhyChooseSection() (+14 more)

### Community 16 - "button.jsx"
Cohesion: 0.10
Nodes (20): PlusIcon(), EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentForm(), ProfileEditor(), EducationSection(), ExperienceSection(), PersonalSection() (+12 more)

### Community 17 - "Header.jsx"
Cohesion: 0.22
Nodes (12): AdminTestsExport(), Header(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator (+4 more)

### Community 18 - "EnhancedJobFilters.jsx"
Cohesion: 0.19
Nodes (17): AdminSidebar(), FilterPanel(), EnhancedFormationFilters(), EnhancedJobFilters(), FilterPanel(), LocationFilter(), normalize(), ResetFiltersButton() (+9 more)

### Community 19 - "AnalyticsDashboard.jsx"
Cohesion: 0.17
Nodes (20): AnalyticsDashboard(), DetailedStatisticsPanel(), FilterBar(), SearchBar(), RecommendationList(), CareerExplorationTab(), CareerFamilyAnalysisTab(), CareerRecommendationsTab() (+12 more)

### Community 20 - "TabsList"
Cohesion: 0.24
Nodes (17): ActivityCard(), CleoActivitySystem(), SavedItems(), FavoritesSection(), IdealJobSection(), UserDetailModal(), SEGMENTS, CVDataReview() (+9 more)

### Community 21 - "EstablishmentDashboard.jsx"
Cohesion: 0.17
Nodes (16): buildAnalytics(), buildProgress(), CLOSE_PROFILE_GAP, countBy(), levelRank(), listLevels(), ranked(), RIASEC_HINTS (+8 more)

### Community 22 - "Card"
Cohesion: 0.05
Nodes (68): ProfileSnapshot(), UserProfilePreview(), SettingsPreview(), ContextPanel(), AIInsightsWidget(), ClusterAnalysisComponent(), QuickStats(), CurrentPlanContent() (+60 more)

### Community 23 - "InterviewPage.jsx"
Cohesion: 0.08
Nodes (19): InterviewResults(), scoreColor(), icons, InterviewSetup(), QUESTION_COUNTS, LiveInterview(), InterviewPage(), aiInterviewService (+11 more)

### Community 24 - "Progress"
Cohesion: 0.10
Nodes (26): CareerCard(), CareerDetails(), TestProgressBar(), AdminLaunchControl(), CleoProfileWidget(), DashboardOverview(), onActivate(), RIASEC_COLORS (+18 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.10
Nodes (32): CATEGORY_STYLES, formatDate(), NewsCard(), NewsPreview(), SkeletonCard(), MetaTags(), CURATED_ARTICLES, ActualitesDetailPage() (+24 more)

### Community 26 - "AnimatedItem"
Cohesion: 0.19
Nodes (15): AudienceSection(), FinalCTASection(), HeroMapSection(), HowItWorksSection(), WAYPOINTS, PAIN_POINTS, ProblemSection(), buildRoute() (+7 more)

### Community 27 - "establishments/dashboard/QuickActions.jsx"
Cohesion: 0.14
Nodes (8): EVENT_TYPES, METADATA_EXAMPLES, EDITABLE_FIELDS, ESTABLISHMENT_COLUMNS, EstablishmentService, normalizeEmails(), syncAuthorizedEmails(), EventLogger

### Community 28 - "providerConfig.jsx"
Cohesion: 0.19
Nodes (8): StripeProvider(), NotificationProvider(), CartContext, CartProvider(), GlobalProviderErrorBoundary, isThirdPartyError(), RootProviders(), THIRD_PARTY_PATTERNS

### Community 29 - "CookieConsentBanner.jsx"
Cohesion: 0.19
Nodes (10): endDrag(), findScroller(), installDragScroll(), removeOldDrafts(), rootElement, BANNER_VERSION, consentManager, ALL_COOKIES (+2 more)

### Community 30 - "ui/use-toast.js"
Cohesion: 0.40
Nodes (10): AdminDataRequests(), formatDate(), isLate(), formatDate(), PrivacyRequestForm(), isOpen(), PrivacyRequestService, REQUEST_STATUS (+2 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.07
Nodes (52): AdminEstablishmentDashboard(), ConnectionActivityChart(), DashboardStats(), StatCard(), EstablishmentInfo(), InfoRow(), InscriptionGrowthChart(), COLORS (+44 more)

### Community 32 - "toaster.jsx"
Cohesion: 0.19
Nodes (11): Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport, SafeToastProvider() (+3 more)

### Community 33 - "JobDetailPage.jsx"
Cohesion: 0.09
Nodes (32): getJobFamily(), JOB_FAMILIES, TrainingsSection(), FormationCard(), PrepareInterviewButton(), JobDetailApplication(), JobDetailCompanyInfo(), COLOR_CLASSES (+24 more)

### Community 34 - "SupabaseAuthContext.jsx"
Cohesion: 0.24
Nodes (6): AuthContext, AuthProvider(), ProtectedAdminRoute(), PLAN_DISPLAY_NAMES, PLAN_TYPES, hasAcceptedTerms()

### Community 35 - "FAQPage.jsx"
Cohesion: 0.25
Nodes (5): categories, FAQCategories(), FAQSearch(), faqData, FAQPage()

### Community 36 - "markdownUtils.jsx"
Cohesion: 0.57
Nodes (6): isTrustedHref(), parseBlocks(), parseBoldItalic(), parseInline(), renderList(), renderMarkdown()

### Community 37 - "realDataServices.test.js"
Cohesion: 0.15
Nodes (14): adaptiveTestQuestions, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, realBlogDataService, realCareerDataService, realEstablishmentDataService, realFormationDataService (+6 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.05
Nodes (36): EDIT_MODE_STYLES, POPUP_STYLES, __dirname, __filename, inlineEditDevPlugin(), auditor, __dirname, DIST_DIR (+28 more)

### Community 39 - "EstablishmentActions.jsx"
Cohesion: 0.16
Nodes (10): ActionButton(), TestCompletionIndicator(), AdminBadge(), AdminButton(), BadgesWidget(), SocialMediaShare(), TooltipContent, socialMediaService (+2 more)

### Community 40 - "PrivacyPage.jsx"
Cohesion: 0.18
Nodes (17): DynamicLegalContent(), LegalLayout(), useLegalDocument(), ConditionsGeneralesPage(), CookiePolicyPage(), PolitiqueConfidentialitePage(), PreferencesRGPDPage(), colorMap (+9 more)

### Community 41 - "NotificationContext.jsx"
Cohesion: 0.47
Nodes (3): NotificationBell(), NotificationContext, useNotifications()

### Community 42 - "HomePage.jsx"
Cohesion: 0.13
Nodes (18): CLEO_POSES, CleoMascot(), FAQHero(), ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage() (+10 more)

### Community 43 - "ProfilePage.jsx"
Cohesion: 0.12
Nodes (22): STATUS_ICONS, statuses, EDUCATION_LEVELS, INTEREST_OPTIONS, normalizeInterests(), OLD_INTERESTS, OLD_LEVELS, OLD_STATUSES (+14 more)

### Community 44 - "AdminGdprDocs.jsx"
Cohesion: 0.40
Nodes (5): AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS

### Community 45 - "react-router-dom"
Cohesion: 0.10
Nodes (27): react-router-dom, AboutPage(), Blog(), BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Breadcrumbs() (+19 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.14
Nodes (18): MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings(), AreaChart(), Badge() (+10 more)

### Community 47 - "framer-motion"
Cohesion: 0.18
Nodes (7): framer-motion, Goals(), ProfileSummaryWidget(), OverviewSection(), StatsGrid(), steps, VIDEOS

### Community 48 - "Dashboard.jsx"
Cohesion: 0.26
Nodes (6): Dashboard(), DashboardSidebar(), useNavigation(), DashboardPage(), AuthDebug, debugAuth()

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.16
Nodes (18): @babel/generator@^7.26.3, COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename, findJSXElementAtPosition(), generateCode(), generateSourceWithMap() (+10 more)

### Community 51 - "EstablishmentAuthContext.jsx"
Cohesion: 0.20
Nodes (13): TermsStep(), ACCESS_ERRORS, AUTH_ERRORS, claimAccess(), EstablishmentAuthContext, EstablishmentAuthProvider(), translate(), useSafeToast() (+5 more)

### Community 52 - "ChatInterface.jsx"
Cohesion: 0.22
Nodes (12): ChatInterface(), MessageBubble(), CleoAvatar(), ChoiceGroup(), ComparisonCard(), RiskAlert(), CleoActionPlan(), CleoChart() (+4 more)

### Community 53 - "geoService.js"
Cohesion: 0.73
Nodes (5): fromGeoApi(), fromGeoplateforme(), getJson(), isValid(), searchCommunes()

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 55 - "vite.config.js"
Cohesion: 0.15
Nodes (10): vite@^4.4.5, @vitejs/plugin-react@^4.0.3, __dirname, __filename, selectionModePlugin(), iframeRouteRestorationPlugin(), vite, @vitejs/plugin-react (+2 more)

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
Cohesion: 0.17
Nodes (11): DiplomaSearch(), DiplomaSelector(), EstablishmentSearch(), InstitutionSearchSplit(), useDebounce(), DiplomaService, InstitutionSearchService, searchCache (+3 more)

### Community 61 - "devDependencies"
Cohesion: 0.07
Nodes (29): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+21 more)

### Community 62 - "CVTemplate.jsx"
Cohesion: 0.13
Nodes (21): uuid@^14.0.1, uuid, CVErrorBoundary, CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2() (+13 more)

### Community 63 - "FormationPathSection.jsx"
Cohesion: 0.25
Nodes (9): FormationPathSection(), Title(), EDUCATION_LABELS, getStatusContext(), ACRONYM_MAP, DEGREE_PREFIXES, DOMAIN_HINTS, extractFormationKeywords() (+1 more)

### Community 64 - "JobExplorer.jsx"
Cohesion: 0.22
Nodes (14): CompanySectorFilter(), SECTORS, JobCardSkeleton(), Pagination(), ResultsSummary(), ALL_SECTOR_ROMES, AlternanceTab(), CompaniesTab() (+6 more)

### Community 65 - "adminAuth.js"
Cohesion: 0.22
Nodes (15): ADMIN_EMAILS, createUserProfile(), getDashboardRoute(), getPermissionsByRole(), getRoleByEmail(), getRoleFromSupabaseUser(), guardPermission(), hasPermission() (+7 more)

### Community 66 - "BlogCacheService"
Cohesion: 0.19
Nodes (4): blogCache, BlogCacheService, CACHE_KEYS, TTL

### Community 67 - "MarcheTravailCard.jsx"
Cohesion: 0.36
Nodes (7): colorBar, colorBg, colorText, fmt(), MarcheTravailCard(), Stat(), tensionDisplay()

### Community 68 - "MetiersExplorer.jsx"
Cohesion: 0.19
Nodes (17): fetchAllMetiers(), MetierCard(), MetiersExplorer(), contractLabel(), formatDate(), JobCard(), OffersFormationsPage(), DOMAIN_SALARY (+9 more)

### Community 69 - "metierRecommendationService.js"
Cohesion: 0.18
Nodes (12): useMetierFeedback(), metierFeedbackService, DIM_LABELS, LIGHT_FIELDS, loadCatalogue(), METIER_FIELDS, metierRecommendationService, romeService (+4 more)

### Community 70 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 71 - "CleoWidget.jsx"
Cohesion: 0.12
Nodes (22): CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences(), SectionTitle(), ToggleRow(), CLEO_FEATURES (+14 more)

### Community 72 - "TestPage.jsx"
Cohesion: 0.25
Nodes (12): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, clearTestProgress(), computeProfile(), computeProfileCode(), computeProfileMeta() (+4 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "react"
Cohesion: 0.04
Nodes (27): lucide-react, react, BlurredMatches(), BlurredMetierCard(), UnlockCTA(), BlogLoadingState(), SkeletonBlogCard(), CookieConsent() (+19 more)

### Community 75 - "form.jsx"
Cohesion: 0.13
Nodes (16): @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator() (+8 more)

### Community 76 - "HowItWorksPage.jsx"
Cohesion: 0.21
Nodes (10): classics, moderns, CTASection(), FiveSteps(), steps, LoadingFallback(), ComparisonSection, FAQ (+2 more)

### Community 77 - "validateSignupForm.js"
Cohesion: 0.24
Nodes (7): validateEmail(), validatePassword(), validatePhone(), validateRequired(), validateStep1(), validateStep2(), validateStep3()

### Community 78 - "carousel.jsx"
Cohesion: 0.39
Nodes (7): Carousel, CarouselContent, CarouselContext, CarouselItem, CarouselNext, CarouselPrevious, useCarousel()

### Community 79 - "ResultsSection.jsx"
Cohesion: 0.60
Nodes (3): ResultsSection(), stats, Counter()

### Community 80 - "OrientationAnalytics.jsx"
Cohesion: 0.25
Nodes (18): BarList(), ChartCard(), EmptyNote(), heatStyle(), LegendItem(), OrientationAnalytics(), ParticipationChart(), percent() (+10 more)

### Community 81 - "adaptiveTestLogic.js"
Cohesion: 0.22
Nodes (7): FINAL_CALIBRATION, INITIAL_QUESTIONS, SECTOR_SPECIFIC_QUESTIONS, calculateMatches(), matchesKeywords(), METIER_ENRICHED_DATA, ROME_DOMAINS

### Community 82 - "activityService.js"
Cohesion: 0.19
Nodes (11): LOCAL_ACTIVITY_CATALOG, activityService, DIMENSION_LABELS, DOMAIN_TO_SKILL_TAGS, learningPathService, RIASEC_SKILL_MAP, localActivityProgress, readAll() (+3 more)

### Community 83 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 84 - "employerSummary.js"
Cohesion: 0.20
Nodes (16): CompanyCard(), hiringLabel(), EmployerInfo(), EmployerLogo(), departmentOf(), EmployerTile(), FeaturedEmployers(), AlternanceJobCard() (+8 more)

### Community 85 - "linkedData.js"
Cohesion: 0.27
Nodes (11): ParcoursupDetailsModal(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers(), getLinksForFormation() (+3 more)

### Community 86 - "PersonalizedPlanPage.jsx"
Cohesion: 0.24
Nodes (9): MetierLoadingSpinner(), ProgressionSection(), SUBTITLES, DIMENSION_LABELS, RiasecProfileSection(), planStatus(), useUserProfile(), PersonalizedPlanPage() (+1 more)

### Community 87 - "LyceeDetailPage.jsx"
Cohesion: 0.09
Nodes (23): TYPE_BADGE, TYPE_ICON, TYPE_ICON_BG, CATEGORY_STYLES, classifyFormation(), cleanFormationLabel(), detectFilieresFromText(), FORMATION_CATEGORIES (+15 more)

### Community 88 - "personalized-plan/RecommendedMetiersSection.jsx"
Cohesion: 0.28
Nodes (11): getEducationGap(), MetierCard(), RecommendedMetiersSection(), RIASEC_LABEL, Title(), EDUCATION_ORDER, getAccessibilityLabel(), getFormationLevel() (+3 more)

### Community 89 - "test-results/CareerCard.jsx"
Cohesion: 0.67
Nodes (3): CareerCard(), getRankStyles(), RIASEC_COLORS

### Community 91 - "UserFilterComponent.jsx"
Cohesion: 0.17
Nodes (19): UserFilterComponent(), MessagingSystem(), NotificationBell(), NotificationsSystem(), Avatar, AvatarFallback, AvatarImage, Command (+11 more)

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 93 - "dependencies"
Cohesion: 0.04
Nodes (53): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, class-variance-authority@^0.7.1, cmdk@^1.1.1, date-fns@^4.1.0, @dnd-kit/core@^6.1.0 (+45 more)

### Community 94 - "LearningPathPage.jsx"
Cohesion: 0.36
Nodes (9): ActivityCard(), ActivityPlayer(), CleoAvatar(), CleoVoiceStep(), FillBlank(), getDailyTip(), LearningPathPage(), MatchingGame() (+1 more)

### Community 96 - "MobileBottomNav.jsx"
Cohesion: 0.40
Nodes (5): EXPLORE_MENU, EXPLORE_PATHS, MobileBottomNav(), PROFILE_PATHS, startsWithAny()

### Community 97 - "metierService.js"
Cohesion: 0.24
Nodes (6): mockMetiers, getCachedMetier(), isCacheExpired(), setCachedMetier(), RIASEC_LEXICON, romeApiService

### Community 98 - "chart.jsx"
Cohesion: 0.36
Nodes (8): ChartContainer, ChartContext, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload(), THEMES, useChart()

### Community 101 - "educationApi.js"
Cohesion: 0.31
Nodes (5): educationApi, normalizeLimitOffset(), normalizeSecteur(), toInt(), toStr()

### Community 103 - "NotificationContext.jsx"
Cohesion: 0.38
Nodes (3): EventTracker, NotificationService, WeeklyReportService

### Community 104 - "invokeEdge"
Cohesion: 0.36
Nodes (7): matchesKeywords(), norm(), useAlternanceSearch(), useCompanySearch(), invokeEdge(), wait(), getFormationById()

### Community 106 - "TestResultsPage.jsx"
Cohesion: 0.13
Nodes (18): AdaptiveTestInterface(), DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel(), GROWTH_LABELS, MetierCard(), RIASEC_NAMES, ScoreBar() (+10 more)

### Community 107 - "input-group.jsx"
Cohesion: 0.28
Nodes (8): InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea()

### Community 110 - "PasswordGenerator.jsx"
Cohesion: 0.46
Nodes (4): PasswordGenerator(), copyToClipboard(), generateSecurePassword(), validatePassword()

### Community 111 - "Cleo.jsx"
Cohesion: 0.15
Nodes (13): Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CTACard(), MetierCards(), QuickActions(), PlanLimitationContext (+5 more)

### Community 112 - "react-helmet-async"
Cohesion: 0.22
Nodes (4): react-helmet-async, TITLES, AdaptiveTestPage(), EstablishmentLoginPage()

### Community 113 - "BlogCarousel.jsx"
Cohesion: 0.36
Nodes (4): BlogCarousel(), ImageOptimizer(), faqBlogArticles, getImageUrl()

### Community 114 - "TestFlowDebugger.jsx"
Cohesion: 0.83
Nodes (3): TestFlowDebugger(), incrementAction(), reinforceCareer()

### Community 115 - "formationService.js"
Cohesion: 0.19
Nodes (5): formationService, GENERIC_WORDS, queueRequest(), RequestQueue, requestQueueService

### Community 116 - "LearningRoadmap.jsx"
Cohesion: 0.47
Nodes (5): getStatus(), LearningRoadmap(), RoadmapNode(), STATUS_NODE, TYPE_ICON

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

### Community 124 - "PersistenceContext.jsx"
Cohesion: 0.31
Nodes (5): PersistenceContext, PersistenceProvider(), handleError(), KEYS, StorageManager

### Community 125 - "dimensions.js"
Cohesion: 0.50
Nodes (4): createEmptyVector(), DIMENSION_KEYS, DIMENSIONS, normalizeVector()

### Community 128 - ".sendEmail"
Cohesion: 0.31
Nodes (5): EMAIL_TYPES, EmailService, isEmail(), isUrl(), toNumber()

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "SignupPage.jsx"
Cohesion: 0.10
Nodes (39): AccountGate(), BirthDateStep(), ConsentStep(), ProtectedAdminRoute(), EnhancedSignupForm(), ParentalConsentModal(), SignupProgress(), steps (+31 more)

### Community 132 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, eslint, lint, preview, seo:audit

### Community 133 - "AuthPage.jsx"
Cohesion: 0.44
Nodes (5): AuthLayout(), AuthTabs(), LoginForm(), AuthPage(), authStyles

### Community 134 - "CVUploadSection.jsx"
Cohesion: 0.17
Nodes (18): pdfjs-dist@^3.11.174, pdfjs-dist, MetierErrorState(), CVUploadSection(), SetupGuide(), Alert, AlertDescription, AlertTitle (+10 more)

### Community 136 - "constellationNodes.js"
Cohesion: 0.24
Nodes (6): constellationNodes, formationLabels, formationNodes, metierNodes, jobsDatabase, TRAIT_MAPPING

### Community 137 - "onisepLyceeService.js"
Cohesion: 0.31
Nodes (7): DEFAULT_FILTERS, loadSavedFilters(), useJobFilters(), calculateDistance(), deg2rad(), filterFormationsByLocation(), NOMINATIM_API_URL

### Community 139 - "competenciesService.js"
Cohesion: 0.50
Nodes (3): competenciesService, HARD_SKILLS_DICT, SOFT_SKILLS_DICT

### Community 140 - "emailTemplates.js"
Cohesion: 0.67
Nodes (3): emailTemplates, escapeAttr(), escapeHtml()

### Community 143 - "navigation-menu.jsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 145 - "RGPDCompliance.js"
Cohesion: 0.83
Nodes (3): getConsentRequirements(), isEUUser(), validateConsent()

### Community 146 - "matchingUtils.js"
Cohesion: 0.17
Nodes (16): ConfidenceIndicator(), MATCHING_CONFIG, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility(), calculateValueAlignment(), detectContradictions() (+8 more)

### Community 148 - "EstablishmentActivationService.js"
Cohesion: 0.50
Nodes (3): bcryptjs@^2.4.3, bcryptjs, EstablishmentActivationService

### Community 149 - "testResultsUtils.js"
Cohesion: 0.29
Nodes (3): advancedMatchingService, calculateRIASECProfile(), processAdvancedTestResults()

### Community 150 - "web-vitals"
Cohesion: 0.67
Nodes (3): web-vitals@^4.2.4, web-vitals, reportWebVitals()

### Community 153 - "ImprovedSignupProgressBar.jsx"
Cohesion: 0.43
Nodes (3): ImprovedSignupProgressBar(), StepIndicatorCircle(), SIGNUP_STEPS

### Community 187 - "ResourcesPage.jsx"
Cohesion: 0.39
Nodes (7): norm(), RESOURCES, ResourcesPage(), safeStr(), trackEvent(), TrackingService, trackPageView()

### Community 190 - "SortantsFormationCard.jsx"
Cohesion: 0.36
Nodes (7): colorBar, colorBg, colorText, fmtN(), fmtPct(), rateColor(), SortantsFormationCard()

### Community 193 - "RecommendedActionsSection.jsx"
Cohesion: 0.38
Nodes (6): ACTION_BASE, buildSublabel(), getActionsForStatus(), RecommendedActionsSection(), RIASEC_TRAIT, STATUS_LABEL

### Community 194 - "auth/EnhancedSignupForm.jsx"
Cohesion: 0.47
Nodes (3): EnhancedSignupForm(), INTERESTS_LIST, SignupForm()

### Community 200 - "UnifiedSignupStep5.jsx"
Cohesion: 0.28
Nodes (7): AlternanceCard(), AlternanceFinder(), LocationFilter(), Slider, useGeolocation(), verifyEstablishmentCode(), getCoordinatesFromLocation()

## Knowledge Gaps
- **70 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `Separator`, `App.jsx`, `cn`, `Label`, `utils.js`, `careerMatching.js`, `CardContent`, `useToast`, `Label`, `riasecMatchingAlgorithm.js`, `Button`, `package.json`, `sidebar.jsx`, `SectorFilterEnhanced.jsx`, `AnimatedSection.jsx`, `button.jsx`, `Header.jsx`, `EnhancedJobFilters.jsx`, `AnalyticsDashboard.jsx`, `TabsList`, `EstablishmentDashboard.jsx`, `Card`, `InterviewPage.jsx`, `Progress`, `ActualitesDetailPage.jsx`, `AnimatedItem`, `establishments/dashboard/QuickActions.jsx`, `providerConfig.jsx`, `CookieConsentBanner.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `toaster.jsx`, `JobDetailPage.jsx`, `SupabaseAuthContext.jsx`, `FAQPage.jsx`, `markdownUtils.jsx`, `EstablishmentActions.jsx`, `PrivacyPage.jsx`, `NotificationContext.jsx`, `HomePage.jsx`, `ProfilePage.jsx`, `AdminGdprDocs.jsx`, `react-router-dom`, `LandingHeroPage.jsx`, `framer-motion`, `Dashboard.jsx`, `EstablishmentAuthContext.jsx`, `ChatInterface.jsx`, `EnhancedMetierCard.jsx`, `useDebounce`, `CVTemplate.jsx`, `FormationPathSection.jsx`, `JobExplorer.jsx`, `MarcheTravailCard.jsx`, `MetiersExplorer.jsx`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `CleoWidget.jsx`, `TestPage.jsx`, `form.jsx`, `HowItWorksPage.jsx`, `carousel.jsx`, `ResultsSection.jsx`, `OrientationAnalytics.jsx`, `securityService.js`, `employerSummary.js`, `linkedData.js`, `PersonalizedPlanPage.jsx`, `LyceeDetailPage.jsx`, `personalized-plan/RecommendedMetiersSection.jsx`, `test-results/CareerCard.jsx`, `ThemeContext.jsx`, `UserFilterComponent.jsx`, `dependencies`, `LearningPathPage.jsx`, `MobileBottomNav.jsx`, `chart.jsx`, `MarketTrends.jsx`, `invokeEdge`, `TestResultsPage.jsx`, `input-group.jsx`, `PasswordGenerator.jsx`, `Cleo.jsx`, `react-helmet-async`, `BlogCarousel.jsx`, `TestFlowDebugger.jsx`, `LearningRoadmap.jsx`, `PersistenceContext.jsx`, `SignupPage.jsx`, `AuthPage.jsx`, `CVUploadSection.jsx`, `useEstablishmentAuth`, `onisepLyceeService.js`, `navigation-menu.jsx`, `matchingUtils.js`, `ImprovedSignupProgressBar.jsx`, `ResourcesPage.jsx`, `SortantsFormationCard.jsx`, `RecommendedActionsSection.jsx`, `auth/EnhancedSignupForm.jsx`, `FormInput.jsx`, `UnifiedSignupStep5.jsx`?**
  _High betweenness centrality (0.242) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.037292025243832475 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `customSupabaseClient.js`, `App.jsx`, `cn`, `Label`, `utils.js`, `careerMatching.js`, `CardContent`, `useToast`, `Label`, `riasecMatchingAlgorithm.js`, `Button`, `package.json`, `sidebar.jsx`, `SectorFilterEnhanced.jsx`, `AnimatedSection.jsx`, `button.jsx`, `Header.jsx`, `EnhancedJobFilters.jsx`, `AnalyticsDashboard.jsx`, `TabsList`, `EstablishmentDashboard.jsx`, `Card`, `InterviewPage.jsx`, `Progress`, `ActualitesDetailPage.jsx`, `AnimatedItem`, `establishments/dashboard/QuickActions.jsx`, `CookieConsentBanner.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `toaster.jsx`, `JobDetailPage.jsx`, `SupabaseAuthContext.jsx`, `FAQPage.jsx`, `EstablishmentActions.jsx`, `PrivacyPage.jsx`, `NotificationContext.jsx`, `HomePage.jsx`, `ProfilePage.jsx`, `AdminGdprDocs.jsx`, `react-router-dom`, `LandingHeroPage.jsx`, `framer-motion`, `Dashboard.jsx`, `ChatInterface.jsx`, `EnhancedMetierCard.jsx`, `useDebounce`, `FormationPathSection.jsx`, `JobExplorer.jsx`, `MarcheTravailCard.jsx`, `MetiersExplorer.jsx`, `FormationDetailsPanel.jsx`, `CleoWidget.jsx`, `TestPage.jsx`, `form.jsx`, `HowItWorksPage.jsx`, `carousel.jsx`, `employerSummary.js`, `linkedData.js`, `PersonalizedPlanPage.jsx`, `LyceeDetailPage.jsx`, `personalized-plan/RecommendedMetiersSection.jsx`, `test-results/CareerCard.jsx`, `UserFilterComponent.jsx`, `dependencies`, `LearningPathPage.jsx`, `MobileBottomNav.jsx`, `MarketTrends.jsx`, `TestResultsPage.jsx`, `PasswordGenerator.jsx`, `Cleo.jsx`, `BlogCarousel.jsx`, `TestFlowDebugger.jsx`, `LearningRoadmap.jsx`, `SignupPage.jsx`, `AuthPage.jsx`, `CVUploadSection.jsx`, `useEstablishmentAuth`, `navigation-menu.jsx`, `matchingUtils.js`, `ImprovedSignupProgressBar.jsx`, `ResourcesPage.jsx`, `SortantsFormationCard.jsx`, `RecommendedActionsSection.jsx`, `auth/EnhancedSignupForm.jsx`, `FormInput.jsx`, `UnifiedSignupStep5.jsx`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `Separator` be split into smaller, more focused modules?**
  _Cohesion score 0.10461538461538461 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `App.jsx`, `cn`, `Label`, `careerMatching.js`, `CardContent`, `useToast`, `Label`, `riasecMatchingAlgorithm.js`, `sidebar.jsx`, `SectorFilterEnhanced.jsx`, `AnimatedSection.jsx`, `button.jsx`, `Header.jsx`, `EnhancedJobFilters.jsx`, `AnalyticsDashboard.jsx`, `TabsList`, `EstablishmentDashboard.jsx`, `Card`, `InterviewPage.jsx`, `Progress`, `ActualitesDetailPage.jsx`, `establishments/dashboard/QuickActions.jsx`, `CookieConsentBanner.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `JobDetailPage.jsx`, `FAQPage.jsx`, `EstablishmentActions.jsx`, `PrivacyPage.jsx`, `HomePage.jsx`, `ProfilePage.jsx`, `react-router-dom`, `framer-motion`, `Dashboard.jsx`, `EstablishmentAuthContext.jsx`, `ChatInterface.jsx`, `EnhancedMetierCard.jsx`, `useDebounce`, `CVTemplate.jsx`, `FormationPathSection.jsx`, `JobExplorer.jsx`, `MetiersExplorer.jsx`, `CleoWidget.jsx`, `TestPage.jsx`, `react`, `HowItWorksPage.jsx`, `carousel.jsx`, `OrientationAnalytics.jsx`, `employerSummary.js`, `linkedData.js`, `LyceeDetailPage.jsx`, `personalized-plan/RecommendedMetiersSection.jsx`, `test-results/CareerCard.jsx`, `UserFilterComponent.jsx`, `LearningPathPage.jsx`, `ErrorBoundary`, `TestResultsPage.jsx`, `input-group.jsx`, `Cleo.jsx`, `BlogCarousel.jsx`, `TestFlowDebugger.jsx`, `LearningRoadmap.jsx`, `SignupPage.jsx`, `AuthPage.jsx`, `CVUploadSection.jsx`, `RecommendedActionsSection.jsx`, `FormInput.jsx`, `UnifiedSignupStep5.jsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.03384567613724577 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.05029838022165388 - nodes in this community are weakly interconnected._