# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 991 files · ~461,926 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3517 nodes · 14786 edges · 209 communities (141 shown, 68 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9a7527bd`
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
- providerConfig.jsx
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
- AccountGate.jsx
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
- CoverLetterRenderer.jsx
- form.jsx
- AuthPage.jsx
- validateSignupForm.js
- FormationDetailPage.jsx
- bcryptjs
- adaptiveQuestions.js
- adaptiveTestLogic.js
- CVErrorBoundary
- aiInterviewService.js
- employerSummary.js
- @dnd-kit/utilities@^3.2.2
- UnifiedSignupStep5.jsx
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
- Cleo.jsx
- AdminEstablishmentDashboard.jsx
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
- Dashboard.jsx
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
- ActualitesPage.jsx
- @supabase/supabase-js
- CleoWidget.jsx
- Skeleton
- subscriptionTiers.js
- CleoProfileBuilder.jsx
- SettingsService.js
- auth/EnhancedSignupForm.jsx
- ProtectedRoute.jsx
- Footer.jsx
- FeaturedEmployers.jsx
- ResultsDisplay.jsx
- framer-motion
- DynamicBackground.jsx
- PageTransition.jsx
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
- `ButtonGroupText()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/button-group.jsx → src/lib/utils.js
- `FieldContent()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/field.jsx → src/lib/utils.js
- `FieldDescription()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/field.jsx → src/lib/utils.js
- `FieldError()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/field.jsx → src/lib/utils.js
- `FieldGroup()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/field.jsx → src/lib/utils.js

## Import Cycles
- None detected.

## Communities (209 total, 68 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.04
Nodes (34): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+26 more)

### Community 1 - "Separator"
Cohesion: 0.07
Nodes (32): class-variance-authority, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, Field(), FieldContent(), FieldDescription() (+24 more)

### Community 2 - "App.jsx"
Cohesion: 0.04
Nodes (82): AboutPage, AccountPage, ActionPlanPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers, AdminSettingsPage, AdminWeightAuditPage (+74 more)

### Community 3 - "sidebar.jsx"
Cohesion: 0.10
Nodes (24): SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader (+16 more)

### Community 4 - "Input"
Cohesion: 0.15
Nodes (22): ConsentStep(), EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentForm(), ColorSettings(), GeneralSettings(), LanguageSettings(), MaintenanceSettings() (+14 more)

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
Cohesion: 0.05
Nodes (49): QuestionChoice(), EstablishmentMenu(), MenuItem(), BlogCard, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink (+41 more)

### Community 9 - "Label"
Cohesion: 0.12
Nodes (41): ALLOWED_TYPES, BlogForm(), FormationForm(), MetierForm(), OffreForm(), EstablishmentFilters(), AdminTestsFilters(), AlternanceFilters() (+33 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.07
Nodes (34): AdaptiveOrientationTest(), CAREERS, questions, generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains(), buildRawCareerVectorFromROME() (+26 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.12
Nodes (33): AudienceSection(), SEGMENTS, B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection(), HeroMapSection() (+25 more)

### Community 12 - "dependencies"
Cohesion: 0.04
Nodes (51): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0 (+43 more)

### Community 13 - "AdminDashboard.jsx"
Cohesion: 0.14
Nodes (24): AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard(), AdminDashboardLoader(), AdminDataRequests, AdminEstablishments, AdminGdprDocs (+16 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.13
Nodes (25): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem, AccordionTrigger (+17 more)

### Community 15 - "DialogContent"
Cohesion: 0.20
Nodes (24): ShareResults(), AdminGdprOps(), AdminOpsCenter(), EstablishmentModal(), UserManagement(), BugReportButton(), BugReportDialog(), CoverLetterTemplateGallery() (+16 more)

### Community 16 - "Button"
Cohesion: 0.06
Nodes (56): lucide-react, react-router-dom, EstablishmentLinkCard(), BlurredMetierCard(), CookieConsent(), CookieConsentBanner(), AICoachWidget(), AIInsightsWidget() (+48 more)

### Community 17 - "useToast"
Cohesion: 0.28
Nodes (26): AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), AdminBlog(), AdminLegalVersions(), SLUG_LABELS, AdminQA() (+18 more)

### Community 18 - "ScrollArea"
Cohesion: 0.17
Nodes (16): AdminSidebar(), AVAILABLE_DISTANCES, AVAILABLE_LEVELS, AVAILABLE_SECTORS, AVAILABLE_TYPES, EnhancedFormationFilters(), EnhancedJobFilters(), SheetContent (+8 more)

### Community 19 - "CVUploadSection.jsx"
Cohesion: 0.12
Nodes (23): pdfjs-dist@^3.11.174, pdfjs-dist, CVImport(), EstablishmentLoginForm(), MetierErrorState(), CVUploadSection(), SetupGuide(), Alert (+15 more)

### Community 20 - "ui/use-toast.js"
Cohesion: 0.08
Nodes (24): EnhancedQuestionCard(), AdminCompliance(), CHECKLIST, useSettingsNotifications(), BlogCommentForm(), Goals(), ProfileSummaryWidget(), OverviewSection() (+16 more)

### Community 21 - "Header.jsx"
Cohesion: 0.12
Nodes (31): date-fns, AdminTests(), AdminUsers(), AdminTestsDetailModal(), AdminTestsExport(), AdminTestsSummaryCards(), SummaryCard(), AdminTestsTable() (+23 more)

### Community 22 - "Badge"
Cohesion: 0.07
Nodes (38): ProfileSnapshot(), AdminLogs(), AdminSupport(), FeedbackStats(), FilterSummary(), FormationCard(), FormationCertification(), FormationOffres() (+30 more)

### Community 23 - "aiInterviewService.js"
Cohesion: 0.12
Nodes (11): InterviewResults(), scoreColor(), InterviewSetup(), LiveInterview(), InterviewPage(), COMPETENCIES, quotaMessage(), interviewPrefill (+3 more)

### Community 24 - "Progress"
Cohesion: 0.09
Nodes (23): AdaptiveTestInterface(), CareerCard(), CareerDetails(), TestProgressBar(), CleoProfileWidget(), DashboardOverview(), onActivate(), RIASEC_COLORS (+15 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.17
Nodes (20): ActualitesDetailPage, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard(), ArticleView(), buildKPIs(), CATEGORY_STYLES (+12 more)

### Community 26 - "EnhancedJobFilters.jsx"
Cohesion: 0.18
Nodes (12): FormationFilters(), FilterPanel(), CONTRACT_TYPES, ContractTypeFilter(), EXPERIENCE_LEVELS, ExperienceFilter(), RemoteWorkFilter(), ResetFiltersButton() (+4 more)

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
Cohesion: 0.18
Nodes (24): ActionButton(), QuickActions(), SettingsImportExport(), DeleteAccountSection(), RgpdDataExport(), AlertDialogAction, AlertDialogCancel, AlertDialogContent (+16 more)

### Community 32 - "providerConfig.jsx"
Cohesion: 0.11
Nodes (15): StripeProvider(), NotificationProvider(), PersistenceContext, PersistenceProvider(), AuthProvider(), CartContext, CartProvider(), handleError() (+7 more)

### Community 33 - "establishmentService.js"
Cohesion: 0.14
Nodes (8): EVENT_TYPES, METADATA_EXAMPLES, AuthCallback(), EDITABLE_FIELDS, ESTABLISHMENT_COLUMNS, normalizeEmails(), syncAuthorizedEmails(), EventLogger

### Community 34 - "input-group.jsx"
Cohesion: 0.28
Nodes (8): InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea()

### Community 35 - "EstablishmentsTable.jsx"
Cohesion: 0.34
Nodes (10): EtablissementsTab(), AdminEstablishments(), EstablishmentsTable(), Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink() (+2 more)

### Community 36 - "TabsList"
Cohesion: 0.11
Nodes (36): AdminSettings(), AuthorizedEmails(), EstablishmentEditForm(), ActivityCard(), CleoActivitySystem(), ContextPanel(), getStatus(), LearningRoadmap() (+28 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.15
Nodes (14): adaptiveTestQuestions, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, realBlogDataService, realCareerDataService, realEstablishmentDataService, realFormationDataService (+6 more)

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
Cohesion: 0.16
Nodes (20): uuid@^14.0.1, uuid, CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2(), CVTemplate3() (+12 more)

### Community 43 - "ProfilePage.jsx"
Cohesion: 0.12
Nodes (23): STATUS_ICONS, statuses, EDUCATION_LEVELS, normalizeEducationLevel(), normalizeInterests(), normalizeStatus(), OLD_INTERESTS, OLD_LEVELS (+15 more)

### Community 44 - "linkedData.js"
Cohesion: 0.27
Nodes (11): ParcoursupDetailsModal(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers(), getLinksForFormation() (+3 more)

### Community 45 - "react-router-dom"
Cohesion: 0.12
Nodes (21): AboutPage(), Blog(), BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Breadcrumbs(), routeNameMap (+13 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.12
Nodes (20): LandingHeroPage, MaintenancePage, MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings() (+12 more)

### Community 47 - "HowItWorksPage.jsx"
Cohesion: 0.22
Nodes (10): classics, moderns, CTASection(), FiveSteps(), steps, LoadingFallback(), ComparisonSection, FAQ (+2 more)

### Community 48 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.10
Nodes (24): @babel/generator@^7.26.3, __dirname, __filename, selectionModePlugin(), COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename (+16 more)

### Community 51 - "AccountGate.jsx"
Cohesion: 0.16
Nodes (15): TermsStep(), ACCESS_ERRORS, AUTH_ERRORS, claimAccess(), EstablishmentAuthContext, EstablishmentAuthProvider(), translate(), useSafeToast() (+7 more)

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
Cohesion: 0.17
Nodes (13): LocationFilter(), normalize(), EstablishmentSearch(), InstitutionSearch(), InstitutionSearchSplit(), useDebounce(), fromGeoApi(), fromGeoplateforme() (+5 more)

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
Cohesion: 0.24
Nodes (12): ChatInterface(), MessageBubble(), ChoiceGroup(), ComparisonCard(), RealityCheck(), RiskAlert(), CleoActionPlan(), CleoChart() (+4 more)

### Community 72 - "TestPage.jsx"
Cohesion: 0.24
Nodes (13): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, clearTestProgress(), computeProfile(), computeProfileCode() (+5 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "CoverLetterRenderer.jsx"
Cohesion: 0.29
Nodes (11): CoverLetterRenderer(), CoverLetterTemplate1(), CoverLetterTemplate2(), CoverLetterTemplate3(), CoverLetterTemplate4(), CoverLetterTemplate5(), CoverLetterTemplate6(), CoverLetterTemplate7() (+3 more)

### Community 75 - "form.jsx"
Cohesion: 0.25
Nodes (9): @radix-ui/react-slot, FormControl, FormDescription, FormFieldContext, FormItem, FormItemContext, FormLabel, FormMessage (+1 more)

### Community 76 - "AuthPage.jsx"
Cohesion: 0.33
Nodes (6): AuthLayout(), AuthTabs(), LoginForm(), PasswordInput(), AuthPage(), authStyles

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

### Community 83 - "aiInterviewService.js"
Cohesion: 0.14
Nodes (8): icons, QUESTION_COUNTS, aiInterviewService, InterviewQuotaError, LEVELS, PERIOD_LABELS, gamificationService, interviewService

### Community 84 - "employerSummary.js"
Cohesion: 0.29
Nodes (11): CompanyCard(), hiringLabel(), EmployerInfo(), EmployerLogo(), bySiren, flush(), getEmployer(), getEmployerLogo() (+3 more)

### Community 86 - "UnifiedSignupStep5.jsx"
Cohesion: 0.16
Nodes (13): AlternanceCard(), AlternanceFinder(), LocationFilter(), contractTypes, experienceLevels, secteursActivite, UnifiedSignupStep5(), SelectLabel (+5 more)

### Community 87 - "LyceeDetailPage.jsx"
Cohesion: 0.18
Nodes (14): CATEGORY_STYLES, classifyFormation(), cleanFormationLabel(), detectFilieresFromText(), FORMATION_CATEGORIES, InfoRow(), LyceeDetailPage(), SECTEUR_KEYWORDS (+6 more)

### Community 88 - "job-explorer/JobCard.jsx"
Cohesion: 0.60
Nodes (4): ContractBadge(), ExperienceBadge(), SectorBadge(), getJobIcon()

### Community 89 - "utils.js"
Cohesion: 0.16
Nodes (13): HELP_SECTIONS, CleoModeSelector(), modes, Carousel, CarouselContent, CarouselContext, CarouselItem, CarouselNext (+5 more)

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

### Community 99 - "Cleo.jsx"
Cohesion: 0.21
Nodes (11): Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CTACard(), QuickActions(), Timeline(), PlanLimitationContext (+3 more)

### Community 100 - "AdminEstablishmentDashboard.jsx"
Cohesion: 0.23
Nodes (9): AdminEstablishmentDashboard(), ConnectionActivityChart(), DashboardStats(), StatCard(), EstablishmentInfo(), InfoRow(), InscriptionGrowthChart(), COLORS (+1 more)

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
Cohesion: 0.09
Nodes (14): react-helmet-async, App(), EnhancedTestPage, ConsentGatedAnalytics(), RouteTitles(), TITLES, StructuredData(), endDrag() (+6 more)

### Community 113 - "BlogCarousel.jsx"
Cohesion: 0.36
Nodes (4): BlogCarousel(), ImageOptimizer(), faqBlogArticles, getImageUrl()

### Community 115 - "activityService.js"
Cohesion: 0.21
Nodes (10): LOCAL_ACTIVITY_CATALOG, DIMENSION_LABELS, DOMAIN_TO_SKILL_TAGS, learningPathService, RIASEC_SKILL_MAP, localActivityProgress, readAll(), storageKey() (+2 more)

### Community 116 - "Dashboard.jsx"
Cohesion: 0.20
Nodes (8): Dashboard(), DashboardSidebar(), NotificationBell(), useNotifications(), useNavigation(), DashboardPage(), AuthDebug, debugAuth()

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
Cohesion: 0.06
Nodes (7): react, BlurredMatches(), UnlockCTA(), BlogLoadingState(), SkeletonBlogCard(), ThemeContext, DEFAULT_FILTERS

### Community 128 - ".sendEmail"
Cohesion: 0.31
Nodes (5): EMAIL_TYPES, EmailService, isEmail(), isUrl(), toNumber()

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "SignupPage.jsx"
Cohesion: 0.10
Nodes (32): BirthDateStep(), AdaptiveQuestion(), ThemeSettings(), EnhancedSignupForm(), ParentalConsentModal(), SignupProgress(), steps, GoogleIcon() (+24 more)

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
Cohesion: 0.31
Nodes (7): DEFAULT_FILTERS, loadSavedFilters(), useJobFilters(), calculateDistance(), deg2rad(), filterFormationsByLocation(), NOMINATIM_API_URL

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
Cohesion: 0.39
Nodes (7): norm(), RESOURCES, ResourcesPage(), safeStr(), trackEvent(), TrackingService, trackPageView()

### Community 188 - "CleoPreferencesModal.jsx"
Cohesion: 0.43
Nodes (7): CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences(), SectionTitle(), ToggleRow()

### Community 189 - "CurrentPlanSection.jsx"
Cohesion: 0.32
Nodes (3): CurrentPlanContent(), CurrentPlanSection(), SubscriptionErrorBoundary

### Community 190 - "SortantsFormationCard.jsx"
Cohesion: 0.36
Nodes (7): colorBar, colorBg, colorText, fmtN(), fmtPct(), rateColor(), SortantsFormationCard()

### Community 191 - "ActualitesPage.jsx"
Cohesion: 0.27
Nodes (9): ActualitesPage, MetaTags(), CURATED_ARTICLES, ActualitesPage(), formatDate(), NewsCard(), SkeletonCard(), CATEGORIES (+1 more)

### Community 193 - "CleoWidget.jsx"
Cohesion: 0.27
Nodes (11): CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), useSubscriptionAccess(), isTrustedHref(), mergeListLines() (+3 more)

### Community 194 - "Skeleton"
Cohesion: 0.33
Nodes (6): EstablishmentStats(), StatCard(), ImageLoader(), SidebarMenuSkeleton, Skeleton(), SkeletonRow()

### Community 195 - "subscriptionTiers.js"
Cohesion: 0.25
Nodes (7): ALL_FEATURES, PRICE_MODES, STRIPE_MODES, STRIPE_PRICES, TIER_ACCESS, TIER_NAMES, TIERS

### Community 196 - "CleoProfileBuilder.jsx"
Cohesion: 0.48
Nodes (3): CleoAvatar(), CleoProfileBuilder(), ProfilingService

### Community 197 - "SettingsService.js"
Cohesion: 0.38
Nodes (4): AuditLoggingService, DEFAULT_SETTINGS, SettingsService, SettingsValidator

### Community 198 - "auth/EnhancedSignupForm.jsx"
Cohesion: 0.47
Nodes (3): EnhancedSignupForm(), INTERESTS_LIST, SignupForm()

### Community 199 - "ProtectedRoute.jsx"
Cohesion: 0.60
Nodes (4): AccountGate(), ProtectedAdminRoute(), missingAccountStep(), ProtectedRoute()

### Community 200 - "Footer.jsx"
Cohesion: 0.80
Nodes (3): Footer(), FooterBackgroundGradient(), TextHoverEffect()

### Community 201 - "FeaturedEmployers.jsx"
Cohesion: 0.70
Nodes (4): departmentOf(), EmployerTile(), FeaturedEmployers(), getFeaturedEmployers()

### Community 203 - "ResultsDisplay.jsx"
Cohesion: 0.60
Nodes (5): getScoreBg(), getScoreColor(), InfoCard(), ResultsDisplay(), ScoreCard()

### Community 205 - "framer-motion"
Cohesion: 0.09
Nodes (8): framer-motion, ResultsSection(), stats, MarketTrends(), TrendCard(), steps, Counter(), VIDEOS

### Community 212 - "DynamicBackground.jsx"
Cohesion: 0.50
Nodes (3): DynamicBackground(), ORBS, SCROLL_PALETTES

### Community 213 - "PageTransition.jsx"
Cohesion: 0.50
Nodes (3): PageTransition(), reducedVariants, variants

## Knowledge Gaps
- **68 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `Separator`, `App.jsx`, `sidebar.jsx`, `Input`, `Card`, `careerMatching.js`, `cn`, `Label`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `DialogContent`, `Button`, `useToast`, `ScrollArea`, `CVUploadSection.jsx`, `ui/use-toast.js`, `Header.jsx`, `Badge`, `aiInterviewService.js`, `Progress`, `ActualitesDetailPage.jsx`, `EnhancedJobFilters.jsx`, `LyceesPage.jsx`, `toaster.jsx`, `AnalyticsDashboard.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `providerConfig.jsx`, `establishmentService.js`, `input-group.jsx`, `EstablishmentsTable.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PrivacyPage.jsx`, `card.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `LandingHeroPage.jsx`, `HowItWorksPage.jsx`, `securityService.js`, `AccountGate.jsx`, `DiplomaGoals.jsx`, `HomePage.jsx`, `WidgetErrorBoundary`, `EnhancedMetierCard.jsx`, `useDebounce`, `CVBuilderPage.jsx`, `JobDetailPage.jsx`, `JobExplorer.jsx`, `MarcheTravailCard.jsx`, `FAQPage.jsx`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `TestPage.jsx`, `CoverLetterRenderer.jsx`, `form.jsx`, `AuthPage.jsx`, `FormationDetailPage.jsx`, `CVErrorBoundary`, `aiInterviewService.js`, `employerSummary.js`, `UnifiedSignupStep5.jsx`, `LyceeDetailPage.jsx`, `job-explorer/JobCard.jsx`, `utils.js`, `UserFilterComponent.jsx`, `package.json`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `MobileBottomNav.jsx`, `chart.jsx`, `Cleo.jsx`, `AdminEstablishmentDashboard.jsx`, `TestResultsPage.jsx`, `PasswordGenerator.jsx`, `ActualitesPage.jsx`, `BlogCarousel.jsx`, `Dashboard.jsx`, `invokeEdge`, `SignupPage.jsx`, `eventTracker.js`, `useJobFilters.js`, `LearningPathPage.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `GestionCookiesPage.jsx`, `useEstablishmentAuth`, `ResourcesPage.jsx`, `CleoPreferencesModal.jsx`, `CurrentPlanSection.jsx`, `SortantsFormationCard.jsx`, `ActualitesPage.jsx`, `CleoWidget.jsx`, `Skeleton`, `subscriptionTiers.js`, `CleoProfileBuilder.jsx`, `auth/EnhancedSignupForm.jsx`, `ProtectedRoute.jsx`, `Footer.jsx`, `FeaturedEmployers.jsx`, `ResultsDisplay.jsx`, `framer-motion`, `DynamicBackground.jsx`, `PageTransition.jsx`?**
  _High betweenness centrality (0.261) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03669467787114846 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Button` to `customSupabaseClient.js`, `sidebar.jsx`, `Input`, `Card`, `careerMatching.js`, `cn`, `Label`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `DialogContent`, `useToast`, `ScrollArea`, `CVUploadSection.jsx`, `ui/use-toast.js`, `Header.jsx`, `Badge`, `aiInterviewService.js`, `Progress`, `ActualitesDetailPage.jsx`, `EnhancedJobFilters.jsx`, `LyceesPage.jsx`, `toaster.jsx`, `AnalyticsDashboard.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `establishmentService.js`, `EstablishmentsTable.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PrivacyPage.jsx`, `card.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `LandingHeroPage.jsx`, `HowItWorksPage.jsx`, `AccountGate.jsx`, `DiplomaGoals.jsx`, `HomePage.jsx`, `WidgetErrorBoundary`, `EnhancedMetierCard.jsx`, `useDebounce`, `CVBuilderPage.jsx`, `JobDetailPage.jsx`, `JobExplorer.jsx`, `MarcheTravailCard.jsx`, `FAQPage.jsx`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `TestPage.jsx`, `AuthPage.jsx`, `FormationDetailPage.jsx`, `CVErrorBoundary`, `aiInterviewService.js`, `employerSummary.js`, `UnifiedSignupStep5.jsx`, `LyceeDetailPage.jsx`, `job-explorer/JobCard.jsx`, `utils.js`, `UserFilterComponent.jsx`, `package.json`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `MobileBottomNav.jsx`, `Cleo.jsx`, `AdminEstablishmentDashboard.jsx`, `TestResultsPage.jsx`, `PasswordGenerator.jsx`, `BlogCarousel.jsx`, `Dashboard.jsx`, `react`, `SignupPage.jsx`, `LearningPathPage.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `useEstablishmentAuth`, `ResourcesPage.jsx`, `CleoPreferencesModal.jsx`, `CurrentPlanSection.jsx`, `SortantsFormationCard.jsx`, `ActualitesPage.jsx`, `CleoWidget.jsx`, `Skeleton`, `CleoProfileBuilder.jsx`, `auth/EnhancedSignupForm.jsx`, `ProtectedRoute.jsx`, `Footer.jsx`, `FeaturedEmployers.jsx`, `ResultsDisplay.jsx`, `framer-motion`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `Separator` be split into smaller, more focused modules?**
  _Cohesion score 0.07357357357357357 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `customSupabaseClient.js`, `App.jsx`, `sidebar.jsx`, `Input`, `Card`, `careerMatching.js`, `cn`, `Label`, `AnimatedItem`, `SectorFilterEnhanced.jsx`, `DialogContent`, `useToast`, `ScrollArea`, `CVUploadSection.jsx`, `ui/use-toast.js`, `Header.jsx`, `Badge`, `Progress`, `ActualitesDetailPage.jsx`, `EnhancedJobFilters.jsx`, `LyceesPage.jsx`, `AnalyticsDashboard.jsx`, `ui/use-toast.js`, `MyDocumentsPage.jsx`, `establishmentService.js`, `input-group.jsx`, `EstablishmentsTable.jsx`, `TabsList`, `EstablishmentsTable.jsx`, `PrivacyPage.jsx`, `card.jsx`, `ProfilePage.jsx`, `linkedData.js`, `react-router-dom`, `HowItWorksPage.jsx`, `AccountGate.jsx`, `HomePage.jsx`, `EnhancedMetierCard.jsx`, `useDebounce`, `CVBuilderPage.jsx`, `JobDetailPage.jsx`, `JobExplorer.jsx`, `FAQPage.jsx`, `ChatInterface.jsx`, `TestPage.jsx`, `AuthPage.jsx`, `FormationDetailPage.jsx`, `CVErrorBoundary`, `employerSummary.js`, `UnifiedSignupStep5.jsx`, `LyceeDetailPage.jsx`, `utils.js`, `UserFilterComponent.jsx`, `Cleo.jsx`, `AdminEstablishmentDashboard.jsx`, `ErrorBoundary`, `TestResultsPage.jsx`, `BlogCarousel.jsx`, `Dashboard.jsx`, `react`, `SignupPage.jsx`, `LearningPathPage.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `CleoPreferencesModal.jsx`, `CurrentPlanSection.jsx`, `ActualitesPage.jsx`, `CleoWidget.jsx`, `CleoProfileBuilder.jsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04443309499489275 - nodes in this community are weakly interconnected._
- **Should `sidebar.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09538461538461539 - nodes in this community are weakly interconnected._