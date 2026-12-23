# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 991 files · ~461,514 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3511 nodes · 14786 edges · 190 communities (138 shown, 52 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `80dd6c49`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- Card
- App.jsx
- react
- Input
- TrainingsSection.jsx
- careerMatching.js
- establishments/dashboard/QuickActions.jsx
- cn
- SelectContent
- riasecMatchingAlgorithm.js
- AnimatedItem
- package.json
- AdminDashboard.jsx
- SectorFilterEnhanced.jsx
- JobExplorer.jsx
- TabsList
- EnhancedMetierCard.jsx
- personalized-plan/RecommendedMetiersSection.jsx
- providerConfig.jsx
- EnhancedFormationFilters.jsx
- DialogContent
- Card
- aiInterviewService.js
- Header.jsx
- ActualitesDetailPage.jsx
- SignupFormValidation.js
- LyceesPage.jsx
- toaster.jsx
- Separator
- useToast
- MyDocumentsPage.jsx
- EstablishmentDashboard.jsx
- categoryPageSEO
- vite.config.js
- matchingUtils.js
- AnalyticsDashboard.jsx
- realDataServices.test.js
- install-missing-components.js
- AdminButton.jsx
- PageHelmet
- CoverLetterRenderer.jsx
- CVTemplate.jsx
- ProfilePage.jsx
- linkedData.js
- MetiersExplorer.jsx
- LandingHeroPage.jsx
- InterviewPage.jsx
- securityService.js
- selection-mode-script.js
- ast-utils.js
- useAuth
- FAQPage.jsx
- HomePage.jsx
- components.json
- CVUploadSection.jsx
- menubar.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- EnhancedJobFilters.jsx
- devDependencies
- CVBuilderPage.jsx
- TrackingPage.jsx
- AdminEstablishmentDashboard.jsx
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- react-helmet-async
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
- Cleo.jsx
- Progress
- activityService.js
- FormationDetailPage.jsx
- HowItWorksPage.jsx
- utils.js
- JobDetailPage.jsx
- HelpButton.jsx
- constellationNodes.js
- UserFilterComponent.jsx
- careerProfileEmbeddingsService.js
- @radix-ui/react-collapsible
- employerSummary.js
- navigation-menu.jsx
- ImprovedSignupProgressBar.jsx
- CookiePolicyPage.jsx
- chart.jsx
- input-group.jsx
- ResourcesPage.jsx
- educationApi.js
- monitoringService.js
- OffersFormationsPage.jsx
- AdminUsers.jsx
- ErrorBoundary
- MetierDetailPage.jsx
- install-missing-components.js
- TooltipContent
- LyceeDetailPage.jsx
- PasswordGenerator.jsx
- carousel.jsx
- empty.jsx
- BlogCarousel.jsx
- AnalyticsCharts.jsx
- LearningPathPage.jsx
- react-router-dom
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- onisepLyceeService.js
- dimensions.js
- WidgetErrorBoundary
- invoiceService.js
- FormationPathSection.jsx
- semanticMatchingErrorHandler.js
- AlternanceFinder.jsx
- scripts
- RecommendationsSection.jsx
- a4PdfExport.js
- eventTracker.js
- AuthPage.jsx
- adaptiveQuestions.js
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- CleoPreferencesModal.jsx
- TestFlowDebugger.jsx
- RGPDCompliance.js
- PersonalizedPlanPage.jsx
- SEOAuditor
- BlogLoadingState.jsx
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
- SettingsService.js
- LearningRoadmap.jsx
- ThemeContext.jsx
- semanticSearchService.js
- useFormationFilters.js
- CleoWidget.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 632 edges
2. `Button` - 588 edges
3. `lucide-react` - 468 edges
4. `cn()` - 394 edges
5. `Card` - 377 edges
6. `CardContent` - 336 edges
7. `Badge()` - 260 edges
8. `useToast()` - 260 edges
9. `customSupabaseClient` - 217 edges
10. `CardHeader` - 209 edges

## Surprising Connections (you probably didn't know these)
- `getImageUrl()` --calls--> `getPublicBlogImageUrl()`  [EXTRACTED]
  src/data/faqBlogArticles.js → src/utils/blogImages.js
- `AdaptiveOrientationTest()` --calls--> `AdaptiveQuestion()`  [EXTRACTED]
  src/components/AdaptiveOrientationTest.jsx → src/components/AdaptiveQuestion.jsx
- `AdaptiveTestPage()` --calls--> `AdaptiveTestInterface()`  [EXTRACTED]
  src/pages/AdaptiveTestPage.jsx → src/components/adaptive-test/AdaptiveTestInterface.jsx
- `PaginationEllipsis()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/pagination.jsx → src/lib/utils.js
- `Empty()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/empty.jsx → src/lib/utils.js

## Import Cycles
- None detected.

## Communities (190 total, 52 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.03
Nodes (37): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+29 more)

### Community 1 - "Card"
Cohesion: 0.06
Nodes (79): recharts, EstablishmentLinkCard(), AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminMonitoring(), AdminOverview(), AdminWiki() (+71 more)

### Community 2 - "App.jsx"
Cohesion: 0.04
Nodes (99): AboutPage, AccountPage, ActionPlanPage, ActualitesDetailPage, ActualitesPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers (+91 more)

### Community 3 - "react"
Cohesion: 0.05
Nodes (43): framer-motion, lucide-react, react, BlurredMatches(), BlurredMetierCard(), CareerCard(), CareerDetails(), UnlockCTA() (+35 more)

### Community 4 - "Input"
Cohesion: 0.12
Nodes (30): FormationForm(), MetierForm(), OffreForm(), EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentForm(), ColorSettings(), GeneralSettings() (+22 more)

### Community 5 - "TrainingsSection.jsx"
Cohesion: 0.36
Nodes (8): getJobFamily(), JOB_FAMILIES, TrainingsSection(), assignMockSector(), fetchFormations(), getFormationById(), getJobDetails(), searchJobs()

### Community 6 - "careerMatching.js"
Cohesion: 0.06
Nodes (55): AdaptiveTestResults(), ResultsHeader(), AdaptiveOrientationTest(), CAREERS, questions, quickMatchTest(), testCareerMatching(), buildReasons() (+47 more)

### Community 7 - "establishments/dashboard/QuickActions.jsx"
Cohesion: 0.13
Nodes (10): ActionButton(), EVENT_TYPES, METADATA_EXAMPLES, AuthCallback(), EDITABLE_FIELDS, ESTABLISHMENT_COLUMNS, EstablishmentService, normalizeEmails() (+2 more)

### Community 8 - "cn"
Cohesion: 0.05
Nodes (62): QuestionChoice(), EstablishmentMenu(), MenuItem(), BlogCard, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink (+54 more)

### Community 9 - "SelectContent"
Cohesion: 0.11
Nodes (38): ALLOWED_TYPES, BlogForm(), AdminDataRequests(), formatDate(), isLate(), EstablishmentFilters(), AdminTestsFilters(), LanguageSettings() (+30 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.10
Nodes (27): RIASEC_DESCRIPTIONS, generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains(), buildRawCareerVectorFromROME(), scoreROME(), DOMAIN_MAPPINGS (+19 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.13
Nodes (28): AudienceSection(), SEGMENTS, B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection(), HeroMapSection() (+20 more)

### Community 12 - "package.json"
Cohesion: 0.02
Nodes (122): dependencies, bcryptjs@^2.4.3, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0, @dnd-kit/core@^6.1.0, @dnd-kit/sortable@^8.0.0 (+114 more)

### Community 13 - "AdminDashboard.jsx"
Cohesion: 0.15
Nodes (23): AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard(), AdminDashboardLoader(), AdminDataRequests, AdminEstablishments, AdminGdprDocs (+15 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.16
Nodes (21): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), FormationFilters(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem (+13 more)

### Community 15 - "JobExplorer.jsx"
Cohesion: 0.27
Nodes (14): CompanySectorFilter(), SECTORS, JobCardSkeleton(), Pagination(), ResultsSummary(), ALL_SECTOR_ROMES, AlternanceTab(), CompaniesTab() (+6 more)

### Community 16 - "TabsList"
Cohesion: 0.20
Nodes (21): SEVERITY_CONFIG, STATUS_CONFIG, AdminSettings(), ActivityCard(), CleoActivitySystem(), SavedItems(), FavoritesSection(), UserDetailModal() (+13 more)

### Community 17 - "EnhancedMetierCard.jsx"
Cohesion: 0.22
Nodes (14): TopMatches(), EnhancedMetierCard(), formatSalaryLabel(), RomeBadge(), SalaryBadge(), SectorBadge(), getMetierIconConfig(), MetierCardIcon() (+6 more)

### Community 18 - "personalized-plan/RecommendedMetiersSection.jsx"
Cohesion: 0.28
Nodes (11): getEducationGap(), MetierCard(), RecommendedMetiersSection(), RIASEC_LABEL, Title(), EDUCATION_ORDER, getAccessibilityLabel(), getFormationLevel() (+3 more)

### Community 19 - "providerConfig.jsx"
Cohesion: 0.12
Nodes (14): StripeProvider(), NotificationProvider(), PersistenceContext, PersistenceProvider(), AuthProvider(), CartContext, CartProvider(), handleError() (+6 more)

### Community 20 - "EnhancedFormationFilters.jsx"
Cohesion: 0.19
Nodes (18): AdminSidebar(), FilterPanel(), AVAILABLE_DISTANCES, AVAILABLE_LEVELS, AVAILABLE_SECTORS, AVAILABLE_TYPES, EnhancedFormationFilters(), FilterPanel() (+10 more)

### Community 21 - "DialogContent"
Cohesion: 0.17
Nodes (28): ShareResults(), EtablissementsTab(), AdminEstablishments(), AdminGdprOps(), AdminOpsCenter(), EstablishmentModal(), AdminTestsDetailModal(), UserManagement() (+20 more)

### Community 22 - "Card"
Cohesion: 0.05
Nodes (60): AdaptiveTestInterface(), ProfileSnapshot(), UserProfilePreview(), AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS (+52 more)

### Community 23 - "aiInterviewService.js"
Cohesion: 0.14
Nodes (8): icons, QUESTION_COUNTS, aiInterviewService, InterviewQuotaError, LEVELS, PERIOD_LABELS, gamificationService, interviewService

### Community 24 - "Header.jsx"
Cohesion: 0.16
Nodes (12): Footer(), Header(), NotificationBell(), DropdownMenuLabel, DropdownMenuSeparator, FooterBackgroundGradient(), TextHoverEffect(), NotificationContext (+4 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.12
Nodes (27): MetaTags(), CURATED_ARTICLES, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard(), ArticleView(), buildKPIs() (+19 more)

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
Cohesion: 0.08
Nodes (32): class-variance-authority, @radix-ui/react-slot, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, Field(), FieldContent() (+24 more)

### Community 30 - "useToast"
Cohesion: 0.13
Nodes (50): date-fns, EnhancedQuestionCard(), AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), AdminBlog(), AdminLegalVersions() (+42 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.28
Nodes (17): QuickActions(), SettingsImportExport(), useSettingsNotifications(), DeleteAccountSection(), RgpdDataExport(), AlertDialogAction, AlertDialogCancel, AlertDialogContent (+9 more)

### Community 32 - "EstablishmentDashboard.jsx"
Cohesion: 0.52
Nodes (6): downloadStudentsCsv(), EstablishmentDashboard(), formatDate(), fullName(), RIASEC_LABELS, StatCard()

### Community 33 - "categoryPageSEO"
Cohesion: 0.31
Nodes (8): BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), categoryPageSEO(), blogCategories, blogPosts, popularTags

### Community 34 - "vite.config.js"
Cohesion: 0.11
Nodes (15): vite@^4.4.5, @vitejs/plugin-react@^4.0.3, __dirname, __filename, selectionModePlugin(), EDIT_MODE_STYLES, POPUP_STYLES, __dirname (+7 more)

### Community 35 - "matchingUtils.js"
Cohesion: 0.13
Nodes (15): advancedMatchingService, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility(), calculateValueAlignment(), detectContradictions(), detectRandomness() (+7 more)

### Community 36 - "AnalyticsDashboard.jsx"
Cohesion: 0.18
Nodes (20): AnalyticsDashboard(), DetailedStatisticsPanel(), FilterBar(), SearchBar(), RecommendationList(), CareerExplorationTab(), CareerFamilyAnalysisTab(), CareerRecommendationsTab() (+12 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.15
Nodes (14): adaptiveTestQuestions, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, realBlogDataService, realCareerDataService, realEstablishmentDataService, realFormationDataService (+6 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.09
Nodes (21): auditor, __dirname, DIST_DIR, PUBLIC_DIR, buildVercelJson(), main(), PRIVATE_ROUTES, PUBLIC_ROUTES (+13 more)

### Community 39 - "AdminButton.jsx"
Cohesion: 0.26
Nodes (4): AdminBadge(), AdminButton(), getUserProfile(), isUserAdmin()

### Community 40 - "PageHelmet"
Cohesion: 0.13
Nodes (24): AboutPage(), DynamicLegalContent(), PageHelmet(), containerVariants, itemVariants, reducedItemVariants, TextReveal(), useLegalDocument() (+16 more)

### Community 41 - "CoverLetterRenderer.jsx"
Cohesion: 0.29
Nodes (11): CoverLetterRenderer(), CoverLetterTemplate1(), CoverLetterTemplate2(), CoverLetterTemplate3(), CoverLetterTemplate4(), CoverLetterTemplate5(), CoverLetterTemplate6(), CoverLetterTemplate7() (+3 more)

### Community 42 - "CVTemplate.jsx"
Cohesion: 0.13
Nodes (21): uuid@^14.0.1, uuid, CVErrorBoundary, CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2() (+13 more)

### Community 43 - "ProfilePage.jsx"
Cohesion: 0.08
Nodes (44): AdaptiveQuestion(), ThemeSettings(), EnhancedSignupForm(), SignupProgress(), steps, GoogleIcon(), UnifiedSignupStep1(), UnifiedSignupStep2() (+36 more)

### Community 44 - "linkedData.js"
Cohesion: 0.27
Nodes (11): ParcoursupDetailsModal(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers(), getLinksForFormation() (+3 more)

### Community 45 - "MetiersExplorer.jsx"
Cohesion: 0.25
Nodes (11): fetchAllMetiers(), MetierCard(), MetiersExplorer(), ExploreMetiersPage(), formationToSlug(), metierToSlug(), slugify(), slugToMetierCode() (+3 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.14
Nodes (18): MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings(), AreaChart(), Badge() (+10 more)

### Community 47 - "InterviewPage.jsx"
Cohesion: 0.20
Nodes (8): InterviewResults(), scoreColor(), InterviewSetup(), LiveInterview(), InterviewPage(), COMPETENCIES, quotaMessage(), interviewPrefill

### Community 48 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.12
Nodes (21): @babel/generator@^7.26.3, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename (+13 more)

### Community 51 - "useAuth"
Cohesion: 0.08
Nodes (29): AccountGate(), BirthDateStep(), ConsentStep(), EnhancedSignupForm(), INTERESTS_LIST, SignupForm(), CookieConsentBanner(), EXPLORE_MENU (+21 more)

### Community 52 - "FAQPage.jsx"
Cohesion: 0.24
Nodes (6): categories, FAQCategories(), FAQHero(), FAQSearch(), faqData, FAQPage()

### Community 53 - "HomePage.jsx"
Cohesion: 0.12
Nodes (21): CLEO_POSES, CleoMascot(), ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage(), NewsPreview (+13 more)

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 55 - "CVUploadSection.jsx"
Cohesion: 0.10
Nodes (30): pdfjs-dist@^3.11.174, pdfjs-dist, CVImport(), EstablishmentLoginForm(), MetierErrorState(), CVUploadSection(), SetupGuide(), Alert (+22 more)

### Community 56 - "menubar.jsx"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 57 - "gtmTracking.js"
Cohesion: 0.21
Nodes (19): enqueue(), flushGtmQueue(), flushQueue(), getGtag(), hasAnalyticsConsent(), isBrowser(), _queue, safeNumber() (+11 more)

### Community 58 - "services/matchingAlgorithm.js"
Cohesion: 0.08
Nodes (28): mockMetiers, applyCriteriaMultiplier(), calculateAdvancedMatching(), calculateConfidence(), calculateDemandScore(), calculateGrowthScore(), calculateHybridScore(), calculateRIASECScore() (+20 more)

### Community 59 - "edit-mode-script.js"
Cohesion: 0.22
Nodes (17): ALLOWED_PARENT_ORIGINS, createDisabledTooltip(), disableEditMode(), enableEditMode(), findDisabledElementAtPoint(), findEditableElementAtPoint(), getParentOrigin(), handleDisabledElementHover() (+9 more)

### Community 60 - "EnhancedJobFilters.jsx"
Cohesion: 0.28
Nodes (10): FilterPanel(), CONTRACT_TYPES, ContractTypeFilter(), EXPERIENCE_LEVELS, ExperienceFilter(), LocationFilter(), normalize(), RemoteWorkFilter() (+2 more)

### Community 61 - "devDependencies"
Cohesion: 0.07
Nodes (29): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+21 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.29
Nodes (12): CompactPreview(), CVFormDataManager(), CVTemplateGallery(), FloatingActionBar(), FormFieldGroup(), AccordionSection(), MobileFormLayout(), PreviewToggle() (+4 more)

### Community 63 - "TrackingPage.jsx"
Cohesion: 0.60
Nodes (3): AICoachWidget(), AICoachPage(), TrackingPage()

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

### Community 68 - "react-helmet-async"
Cohesion: 0.12
Nodes (10): react-helmet-async, TITLES, endDrag(), findScroller(), installDragScroll(), rootElement, AdaptiveTestPage(), EstablishmentForgotPasswordPage() (+2 more)

### Community 69 - "metierRecommendationService.js"
Cohesion: 0.18
Nodes (12): useMetierFeedback(), metierFeedbackService, DIM_LABELS, LIGHT_FIELDS, loadCatalogue(), METIER_FIELDS, metierRecommendationService, romeService (+4 more)

### Community 70 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 71 - "ChatInterface.jsx"
Cohesion: 0.18
Nodes (17): ChatInterface(), MessageBubble(), InteractiveResponse(), CleoAvatar(), ChoiceGroup(), ComparisonCard(), RealityCheck(), RiskAlert() (+9 more)

### Community 72 - "ProfileResultsPage.jsx"
Cohesion: 0.24
Nodes (13): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, clearTestProgress(), computeProfile(), computeProfileCode() (+5 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "geoService.js"
Cohesion: 0.47
Nodes (7): FormationsPage(), fromGeoApi(), fromGeoplateforme(), getJson(), isValid(), searchCommunes(), fetchFormations()

### Community 75 - "form.jsx"
Cohesion: 0.29
Nodes (8): FormControl, FormDescription, FormFieldContext, FormItem, FormItemContext, FormLabel, FormMessage, useFormField()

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

### Community 82 - "Cleo.jsx"
Cohesion: 0.17
Nodes (9): Cleo(), FIELD_LABELS, renderSimpleMarkdown(), PlanLimitationContext, usePlanLimitation(), cleoResponseService, cleoService, FEMALE_NAME_HINTS (+1 more)

### Community 83 - "Progress"
Cohesion: 0.08
Nodes (29): TestProgressBar(), AdminLaunchControl(), CleoProfileWidget(), DashboardOverview(), onActivate(), RIASEC_COLORS, RIASEC_LABELS, TestHistoryInline() (+21 more)

### Community 84 - "activityService.js"
Cohesion: 0.19
Nodes (11): LOCAL_ACTIVITY_CATALOG, activityService, DIMENSION_LABELS, DOMAIN_TO_SKILL_TAGS, learningPathService, RIASEC_SKILL_MAP, localActivityProgress, readAll() (+3 more)

### Community 85 - "FormationDetailPage.jsx"
Cohesion: 0.21
Nodes (8): formationDetailSEO(), FormationCertification, FormationDebouches, FormationDetailPage(), FormationOffres, FormationProgramme, FormationStatistiques, SectionSkeleton()

### Community 86 - "HowItWorksPage.jsx"
Cohesion: 0.16
Nodes (13): classics, moderns, CTASection(), FiveSteps(), steps, ResultsSection(), stats, LoadingFallback() (+5 more)

### Community 87 - "utils.js"
Cohesion: 0.12
Nodes (14): CleoModeSelector(), modes, CityAutocomplete(), DiplomaSearch(), DiplomaSelector(), EstablishmentSearch(), InstitutionSearchSplit(), useDebounce() (+6 more)

### Community 88 - "JobDetailPage.jsx"
Cohesion: 0.11
Nodes (26): PrepareInterviewButton(), JobDetailApplication(), JobDetailCompanyInfo(), COLOR_CLASSES, getSectionMeta(), isBulletLine(), isSectionHeader(), JobDetailDescription() (+18 more)

### Community 89 - "HelpButton.jsx"
Cohesion: 0.43
Nodes (4): HELP_SECTIONS, HelpButton(), HelpIcon(), HelpTooltip()

### Community 90 - "constellationNodes.js"
Cohesion: 0.24
Nodes (6): constellationNodes, formationLabels, formationNodes, metierNodes, jobsDatabase, TRAIT_MAPPING

### Community 91 - "UserFilterComponent.jsx"
Cohesion: 0.19
Nodes (14): UserFilterComponent(), NotificationBell(), NotificationsSystem(), Command, CommandDialog(), CommandEmpty, CommandGroup, CommandInput (+6 more)

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 94 - "employerSummary.js"
Cohesion: 0.20
Nodes (18): CompanyCard(), hiringLabel(), EmployerDialog(), EmployerInfo(), EmployerLogo(), departmentOf(), EmployerTile(), FeaturedEmployers() (+10 more)

### Community 95 - "navigation-menu.jsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 96 - "ImprovedSignupProgressBar.jsx"
Cohesion: 0.43
Nodes (3): ImprovedSignupProgressBar(), StepIndicatorCircle(), SIGNUP_STEPS

### Community 97 - "CookiePolicyPage.jsx"
Cohesion: 0.29
Nodes (6): CookiePreferences(), LegalLayout(), navItems, ConditionsGeneralesPage(), CookiePolicyPage(), PolitiqueConfidentialitePage()

### Community 98 - "chart.jsx"
Cohesion: 0.36
Nodes (8): ChartContainer, ChartContext, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload(), THEMES, useChart()

### Community 99 - "input-group.jsx"
Cohesion: 0.28
Nodes (8): InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea()

### Community 100 - "ResourcesPage.jsx"
Cohesion: 0.33
Nodes (8): PartnershipPage(), norm(), RESOURCES, ResourcesPage(), safeStr(), trackEvent(), TrackingService, trackPageView()

### Community 101 - "educationApi.js"
Cohesion: 0.31
Nodes (5): educationApi, normalizeLimitOffset(), normalizeSecteur(), toInt(), toStr()

### Community 103 - "OffersFormationsPage.jsx"
Cohesion: 0.23
Nodes (9): ImageLoader(), Skeleton(), SkeletonRow(), contractLabel(), formatDate(), JobCard(), OffersFormationsPage(), DOMAIN_SALARY (+1 more)

### Community 104 - "AdminUsers.jsx"
Cohesion: 0.21
Nodes (14): AdminTests(), AdminUsers(), AdminTestsExport(), AdminTestsSummaryCards(), SummaryCard(), DIM_LABELS, getTestView(), MessagingSystem() (+6 more)

### Community 106 - "MetierDetailPage.jsx"
Cohesion: 0.08
Nodes (34): CareerProgressionChart(), EducationRequirements(), JobMarketTrends(), SalaryComparisonChart(), SkillsDistributionPie(), SkillsRadarChart(), FeedbackStats(), FeedbackWidget() (+26 more)

### Community 107 - "install-missing-components.js"
Cohesion: 0.27
Nodes (9): APP_DIR, COMPONENT_NAME_TO_INSTALLABLE_COMPONENT_NAME_MAP, componentExists(), FILES_UPDATED_BY_SHADCN_INIT, findImportedComponentNames(), pathExists(), run(), runCommand() (+1 more)

### Community 108 - "TooltipContent"
Cohesion: 0.33
Nodes (4): ActionButton(), BadgesWidget(), TooltipContent, socialMediaService

### Community 109 - "LyceeDetailPage.jsx"
Cohesion: 0.14
Nodes (17): CATEGORY_STYLES, classifyFormation(), cleanFormationLabel(), detectFilieresFromText(), FORMATION_CATEGORIES, InfoRow(), LyceeDetailPage(), SECTEUR_KEYWORDS (+9 more)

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

### Community 114 - "AnalyticsCharts.jsx"
Cohesion: 0.29
Nodes (5): COLORS, ComparisonBarChart(), SkillsRadarChart(), StudentDetailAnalysis(), TemporalComparisonTool()

### Community 115 - "LearningPathPage.jsx"
Cohesion: 0.29
Nodes (10): ActivityCard(), ActivityPlayer(), CleoAvatar(), CleoVoiceStep(), FillBlank(), getDailyTip(), LearningPathPage(), MatchingGame() (+2 more)

### Community 116 - "react-router-dom"
Cohesion: 0.10
Nodes (12): react-router-dom, Blog(), Breadcrumbs(), routeNameMap, Dashboard(), VIDEOS, useEstablishmentAuth(), useNavigation() (+4 more)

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

### Community 124 - "onisepLyceeService.js"
Cohesion: 0.16
Nodes (11): matchesKeywords(), norm(), useAlternanceSearch(), useCompanySearch(), invokeEdge(), wait(), formationService, CACHE (+3 more)

### Community 125 - "dimensions.js"
Cohesion: 0.50
Nodes (4): createEmptyVector(), DIMENSION_KEYS, DIMENSIONS, normalizeVector()

### Community 128 - "FormationPathSection.jsx"
Cohesion: 0.27
Nodes (8): FormationPathSection(), Title(), EDUCATION_LABELS, ACRONYM_MAP, DEGREE_PREFIXES, DOMAIN_HINTS, extractFormationKeywords(), STOPWORDS

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "AlternanceFinder.jsx"
Cohesion: 0.38
Nodes (6): AlternanceCard(), AlternanceFinder(), LocationFilter(), Slider, useGeolocation(), getCoordinatesFromLocation()

### Community 132 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, eslint, lint, preview, seo:audit

### Community 133 - "RecommendationsSection.jsx"
Cohesion: 0.33
Nodes (5): DIMENSION_LABELS, InsightsSection(), RecommendationGroup(), RecommendationsSection(), MATCHING_CONFIG

### Community 134 - "a4PdfExport.js"
Cohesion: 0.42
Nodes (6): collectTextLines(), exportA4Pdf(), mountOffscreenCopy(), toEncodable(), exportCoverLetterPDF(), exportCVPDF()

### Community 135 - "eventTracker.js"
Cohesion: 0.38
Nodes (3): EventTracker, NotificationService, WeeklyReportService

### Community 136 - "AuthPage.jsx"
Cohesion: 0.33
Nodes (6): AuthLayout(), AuthTabs(), LoginForm(), PasswordInput(), AuthPage(), authStyles

### Community 137 - "adaptiveQuestions.js"
Cohesion: 0.29
Nodes (5): adaptiveQuestionPool, OPTIONS, adaptiveTestEngine, CATEGORIES, TestPhases

### Community 139 - "competenciesService.js"
Cohesion: 0.50
Nodes (3): competenciesService, HARD_SKILLS_DICT, SOFT_SKILLS_DICT

### Community 140 - "emailTemplates.js"
Cohesion: 0.67
Nodes (3): emailTemplates, escapeAttr(), escapeHtml()

### Community 142 - "CleoPreferencesModal.jsx"
Cohesion: 0.26
Nodes (11): CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences(), SectionTitle(), ToggleRow(), CleoSidebar() (+3 more)

### Community 143 - "TestFlowDebugger.jsx"
Cohesion: 0.29
Nodes (4): TestFlowDebugger(), getCareerStats(), incrementAction(), reinforceCareer()

### Community 145 - "RGPDCompliance.js"
Cohesion: 0.83
Nodes (3): getConsentRequirements(), isEUUser(), validateConsent()

### Community 146 - "PersonalizedPlanPage.jsx"
Cohesion: 0.13
Nodes (15): ProgressionSection(), SUBTITLES, ACTION_BASE, buildSublabel(), getActionsForStatus(), RecommendedActionsSection(), RIASEC_TRAIT, STATUS_LABEL (+7 more)

### Community 150 - "web-vitals"
Cohesion: 0.67
Nodes (3): web-vitals@^4.2.4, web-vitals, reportWebVitals()

### Community 188 - "SettingsService.js"
Cohesion: 0.31
Nodes (6): AuthorizedEmails(), EstablishmentEditForm(), AuditLoggingService, DEFAULT_SETTINGS, SettingsService, SettingsValidator

### Community 191 - "LearningRoadmap.jsx"
Cohesion: 0.47
Nodes (5): getStatus(), LearningRoadmap(), RoadmapNode(), STATUS_NODE, TYPE_ICON

### Community 211 - "CleoWidget.jsx"
Cohesion: 0.13
Nodes (21): CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), DashboardSidebar(), ALL_FEATURES, FEATURES (+13 more)

## Knowledge Gaps
- **52 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `Card`, `App.jsx`, `Input`, `TrainingsSection.jsx`, `careerMatching.js`, `establishments/dashboard/QuickActions.jsx`, `cn`, `SelectContent`, `AnimatedItem`, `package.json`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `TabsList`, `EnhancedMetierCard.jsx`, `personalized-plan/RecommendedMetiersSection.jsx`, `providerConfig.jsx`, `EnhancedFormationFilters.jsx`, `DialogContent`, `Card`, `aiInterviewService.js`, `Header.jsx`, `ActualitesDetailPage.jsx`, `SignupFormValidation.js`, `LyceesPage.jsx`, `toaster.jsx`, `Separator`, `useToast`, `MyDocumentsPage.jsx`, `EstablishmentDashboard.jsx`, `categoryPageSEO`, `AnalyticsDashboard.jsx`, `AdminButton.jsx`, `PageHelmet`, `CoverLetterRenderer.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `MetiersExplorer.jsx`, `LandingHeroPage.jsx`, `InterviewPage.jsx`, `securityService.js`, `useAuth`, `FAQPage.jsx`, `HomePage.jsx`, `CVUploadSection.jsx`, `menubar.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `TrackingPage.jsx`, `AdminEstablishmentDashboard.jsx`, `MarcheTravailCard.jsx`, `react-helmet-async`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `geoService.js`, `form.jsx`, `SortantsFormationCard.jsx`, `useJobFilters.js`, `Cleo.jsx`, `Progress`, `FormationDetailPage.jsx`, `HowItWorksPage.jsx`, `utils.js`, `JobDetailPage.jsx`, `HelpButton.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `CookiePolicyPage.jsx`, `chart.jsx`, `input-group.jsx`, `ResourcesPage.jsx`, `OffersFormationsPage.jsx`, `AdminUsers.jsx`, `MetierDetailPage.jsx`, `TooltipContent`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `AnalyticsCharts.jsx`, `LearningPathPage.jsx`, `react-router-dom`, `onisepLyceeService.js`, `FormationPathSection.jsx`, `AlternanceFinder.jsx`, `RecommendationsSection.jsx`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `PersonalizedPlanPage.jsx`, `BlogLoadingState.jsx`, `SettingsService.js`, `LearningRoadmap.jsx`, `ThemeContext.jsx`, `useFormationFilters.js`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.242) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.034161490683229816 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `customSupabaseClient.js`, `Card`, `Input`, `TrainingsSection.jsx`, `careerMatching.js`, `establishments/dashboard/QuickActions.jsx`, `cn`, `SelectContent`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `package.json`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `TabsList`, `EnhancedMetierCard.jsx`, `personalized-plan/RecommendedMetiersSection.jsx`, `EnhancedFormationFilters.jsx`, `DialogContent`, `Card`, `aiInterviewService.js`, `Header.jsx`, `ActualitesDetailPage.jsx`, `LyceesPage.jsx`, `toaster.jsx`, `useToast`, `MyDocumentsPage.jsx`, `EstablishmentDashboard.jsx`, `categoryPageSEO`, `AnalyticsDashboard.jsx`, `AdminButton.jsx`, `PageHelmet`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `MetiersExplorer.jsx`, `LandingHeroPage.jsx`, `InterviewPage.jsx`, `useAuth`, `FAQPage.jsx`, `HomePage.jsx`, `CVUploadSection.jsx`, `menubar.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `TrackingPage.jsx`, `AdminEstablishmentDashboard.jsx`, `MarcheTravailCard.jsx`, `react-helmet-async`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `geoService.js`, `SortantsFormationCard.jsx`, `Cleo.jsx`, `Progress`, `FormationDetailPage.jsx`, `HowItWorksPage.jsx`, `utils.js`, `JobDetailPage.jsx`, `HelpButton.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `CookiePolicyPage.jsx`, `ResourcesPage.jsx`, `OffersFormationsPage.jsx`, `AdminUsers.jsx`, `MetierDetailPage.jsx`, `TooltipContent`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `LearningPathPage.jsx`, `react-router-dom`, `FormationPathSection.jsx`, `AlternanceFinder.jsx`, `RecommendationsSection.jsx`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `PersonalizedPlanPage.jsx`, `BlogLoadingState.jsx`, `SettingsService.js`, `LearningRoadmap.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `Card` be split into smaller, more focused modules?**
  _Cohesion score 0.05819916517590936 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `react` to `Card`, `Input`, `TrainingsSection.jsx`, `careerMatching.js`, `establishments/dashboard/QuickActions.jsx`, `cn`, `SelectContent`, `AnimatedItem`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `TabsList`, `EnhancedMetierCard.jsx`, `personalized-plan/RecommendedMetiersSection.jsx`, `EnhancedFormationFilters.jsx`, `DialogContent`, `Card`, `Header.jsx`, `ActualitesDetailPage.jsx`, `LyceesPage.jsx`, `useToast`, `MyDocumentsPage.jsx`, `EstablishmentDashboard.jsx`, `categoryPageSEO`, `AnalyticsDashboard.jsx`, `AdminButton.jsx`, `PageHelmet`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `MetiersExplorer.jsx`, `useAuth`, `FAQPage.jsx`, `HomePage.jsx`, `CVUploadSection.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `TrackingPage.jsx`, `AdminEstablishmentDashboard.jsx`, `react-helmet-async`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `geoService.js`, `Cleo.jsx`, `Progress`, `FormationDetailPage.jsx`, `HowItWorksPage.jsx`, `utils.js`, `JobDetailPage.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `CookiePolicyPage.jsx`, `input-group.jsx`, `OffersFormationsPage.jsx`, `AdminUsers.jsx`, `ErrorBoundary`, `MetierDetailPage.jsx`, `TooltipContent`, `LyceeDetailPage.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `LearningPathPage.jsx`, `react-router-dom`, `FormationPathSection.jsx`, `AlternanceFinder.jsx`, `RecommendationsSection.jsx`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `SettingsService.js`, `LearningRoadmap.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.03505323505323505 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.04535742035742036 - nodes in this community are weakly interconnected._