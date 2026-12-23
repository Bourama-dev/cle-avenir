# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 989 files · ~460,936 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3505 nodes · 14736 edges · 198 communities (136 shown, 62 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `927b69b0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- CardContent
- App.jsx
- react
- Input
- Card
- careerMatching.js
- metierService.js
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
- CardDescription
- providerConfig.jsx
- ActualitesPage.jsx
- DialogContent
- Badge
- aiInterviewService.js
- useCVExtraction.js
- ActualitesDetailPage.jsx
- SignupFormValidation.js
- LyceesPage.jsx
- toaster.jsx
- Separator
- useToast
- MyDocumentsPage.jsx
- react-helmet-async
- categoryPageSEO
- useDebounce
- matchingUtils.js
- AnalyticsDashboard.jsx
- realDataServices.test.js
- install-missing-components.js
- EstablishmentsTable.jsx
- PreferencesRGPDPage.jsx
- CoverLetterRenderer.jsx
- CVTemplate.jsx
- ProfilePage.jsx
- linkedData.js
- PageHelmet
- LandingHeroPage.jsx
- CleoPage.jsx
- securityService.js
- selection-mode-script.js
- ast-utils.js
- useAuth
- FAQPage.jsx
- react-router-dom
- components.json
- EstablishmentForm.jsx
- menubar.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- EnhancedJobFilters.jsx
- devDependencies
- CVBuilderPage.jsx
- cvFormDataService.js
- AdminEstablishmentDashboard.jsx
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- main.jsx
- metierRecommendationService.js
- FormationDetailsPanel.jsx
- ChatInterface.jsx
- ProfileResultsPage.jsx
- metierScoringService.js
- auth/EnhancedSignupForm.jsx
- form.jsx
- emailService.js
- validateSignupForm.js
- SortantsFormationCard.jsx
- useJobFilters.js
- contextualRecommendationService.js
- adaptiveTestLogic.js
- CleoProfileBuilder.jsx
- ProfileResultsPage.jsx
- activityService.js
- FormationDetailPage.jsx
- AdminGdprDocs.jsx
- DiplomaSearch.jsx
- JobDetailPage.jsx
- HelpButton.jsx
- constellationNodes.js
- UserFilterComponent.jsx
- careerProfileEmbeddingsService.js
- @radix-ui/react-collapsible
- employerSummary.js
- navigation-menu.jsx
- ImprovedSignupProgressBar.jsx
- MobileBottomNav.jsx
- chart.jsx
- ResultsDisplay.jsx
- ResourcesPage.jsx
- educationApi.js
- monitoringService.js
- OffersFormationsPage.jsx
- AdminUsers.jsx
- ErrorBoundary
- lucide-react
- ParentalConsentPage.jsx
- UnlockCTA.jsx
- LyceeDetailPage.jsx
- PasswordGenerator.jsx
- carousel.jsx
- empty.jsx
- BlogCarousel.jsx
- AnalyticsCharts.jsx
- LearningPathPage.jsx
- Dashboard.jsx
- apiQueue
- storageService.js
- serviceWorkerRegistration.js
- scoringAlgorithm.js
- compilerOptions
- AppRouteErrorBoundary
- invokeEdge
- dimensions.js
- DynamicBackground.jsx
- invoiceService.js
- PageTransition.jsx
- semanticMatchingErrorHandler.js
- Button
- scripts
- test-results/CareerCard.jsx
- eventTracker.js
- AuthPage.jsx
- UpgradePlan.jsx
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- CleoPreferencesModal.jsx
- TestFlowDebugger.jsx
- RGPDCompliance.js
- PersonalizedPlanPage.jsx
- EstablishmentMenu.jsx
- useEstablishmentAuth
- html2canvas
- web-vitals
- coverLetterTemplates.js
- expandedQuestions.js
- jspdf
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
- @radix-ui/react-scroll-area
- SettingsService.js
- react-hook-form
- @stripe/react-stripe-js@^2.3.1
- LearningRoadmap.jsx
- @supabase/supabase-js
- @vercel/speed-insights
- ThemeContext.jsx
- semanticSearchService.js
- useFormationFilters.js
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
- `AdaptiveOrientationTest()` --calls--> `AdaptiveQuestion()`  [EXTRACTED]
  src/components/AdaptiveOrientationTest.jsx → src/components/AdaptiveQuestion.jsx
- `AdaptiveTestPage()` --calls--> `AdaptiveTestInterface()`  [EXTRACTED]
  src/pages/AdaptiveTestPage.jsx → src/components/adaptive-test/AdaptiveTestInterface.jsx
- `ProfileEditor()` --calls--> `Button`  [EXTRACTED]
  src/components/dashboard/ProfileEditor.jsx → src/components/ui/button.jsx
- `EstablishmentLoginPage()` --calls--> `EstablishmentLoginForm()`  [EXTRACTED]
  src/pages/EstablishmentLoginPage.jsx → src/components/establishment/EstablishmentLoginForm.jsx
- `ButtonGroupText()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/button-group.jsx → src/lib/utils.js

## Import Cycles
- None detected.

## Communities (198 total, 62 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.04
Nodes (37): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+29 more)

### Community 1 - "CardContent"
Cohesion: 0.07
Nodes (62): recharts, TestProgressBar(), AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminLaunchControl(), AdminMonitoring(), AdminOverview() (+54 more)

### Community 2 - "App.jsx"
Cohesion: 0.04
Nodes (80): AboutPage, AccountPage, ActionPlanPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers, AdminSettingsPage, AdminWeightAuditPage (+72 more)

### Community 3 - "react"
Cohesion: 0.05
Nodes (6): react, BlogLoadingState(), SkeletonBlogCard(), MarketTrends(), TrendCard(), steps

### Community 4 - "Input"
Cohesion: 0.08
Nodes (41): AdminSidebar(), AdminWiki(), PlusIcon(), AuthorizedEmails(), EstablishmentEditForm(), EstablishmentCodeManager(), ColorSettings(), GeneralSettings() (+33 more)

### Community 5 - "Card"
Cohesion: 0.08
Nodes (23): UserProfilePreview(), CleoQuiz(), InteractiveComparison(), RecommendationCarousel(), SwipeCard(), QuickStats(), CurrentPlanContent(), CurrentPlanSection() (+15 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.05
Nodes (62): AdaptiveTestResults(), ResultsHeader(), AdaptiveOrientationTest(), ProfessionsVerification(), ProfileMetierMatcher(), ProfileTest(), questionIcons, RecommendedJobs() (+54 more)

### Community 7 - "metierService.js"
Cohesion: 0.12
Nodes (11): mockMetiers, formationService, getCachedMetier(), isCacheExpired(), setCachedMetier(), RIASEC_LEXICON, getFormationById(), queueRequest() (+3 more)

### Community 8 - "cn"
Cohesion: 0.05
Nodes (71): QuestionChoice(), CleoModeSelector(), modes, EnhancedFormationFilters(), ImageLoader(), Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem (+63 more)

### Community 9 - "SelectContent"
Cohesion: 0.09
Nodes (49): ALLOWED_TYPES, BlogForm(), MetierForm(), OffreForm(), AdminDataRequests(), formatDate(), isLate(), EstablishmentFilters() (+41 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.11
Nodes (26): generateDetailedResults(), buildUserVector(), calculateDomainBonus(), extractUserDomains(), buildRawCareerVectorFromROME(), scoreROME(), DOMAIN_MAPPINGS, getDomainById() (+18 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.11
Nodes (36): AudienceSection(), SEGMENTS, B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection(), HeroMapSection() (+28 more)

### Community 12 - "package.json"
Cohesion: 0.03
Nodes (106): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, bcryptjs@^2.4.3, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0 (+98 more)

### Community 13 - "AdminDashboard.jsx"
Cohesion: 0.11
Nodes (28): AccountGate(), AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard(), AdminDashboardLoader(), AdminDataRequests, AdminEstablishments (+20 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.13
Nodes (25): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem, AccordionTrigger (+17 more)

### Community 15 - "JobExplorer.jsx"
Cohesion: 0.22
Nodes (15): CompanySectorFilter(), SECTORS, JobCardSkeleton(), Pagination(), ResultsSummary(), ALL_SECTOR_ROMES, AlternanceJobCard(), AlternanceTab() (+7 more)

### Community 16 - "TabsList"
Cohesion: 0.19
Nodes (22): AdminSettings(), ActivityCard(), CleoActivitySystem(), CVForm(), SavedItems(), FavoritesSection(), IdealJobSection(), CareerFamilyDetailModal() (+14 more)

### Community 17 - "EnhancedMetierCard.jsx"
Cohesion: 0.23
Nodes (14): TopMatches(), EnhancedMetierCard(), formatSalaryLabel(), RomeBadge(), SalaryBadge(), SectorBadge(), getMetierIconConfig(), MetierCardIcon() (+6 more)

### Community 18 - "CardDescription"
Cohesion: 0.16
Nodes (15): CleoUpgradePrompt(), DataDeletionRequest(), CareerMatchCard(), QuizResults(), JobCard(), CardDescription, CardFooter, calculateMatches() (+7 more)

### Community 19 - "providerConfig.jsx"
Cohesion: 0.09
Nodes (20): StripeProvider(), NotificationProvider(), PersistenceContext, PersistenceProvider(), ACCESS_ERRORS, AUTH_ERRORS, claimAccess(), EstablishmentAuthContext (+12 more)

### Community 20 - "ActualitesPage.jsx"
Cohesion: 0.18
Nodes (14): ActualitesPage, CATEGORY_STYLES, formatDate(), NewsCard(), NewsPreview(), SkeletonCard(), MetaTags(), CURATED_ARTICLES (+6 more)

### Community 21 - "DialogContent"
Cohesion: 0.16
Nodes (31): ShareResults(), EtablissementsTab(), AdminEstablishments(), AdminGdprOps(), AdminOpsCenter(), AdminUsers(), EstablishmentModal(), AdminTestsDetailModal() (+23 more)

### Community 22 - "Badge"
Cohesion: 0.06
Nodes (43): ProfileSnapshot(), AdminLogs(), AdminSupport(), ContextPanel(), JobsSection(), FeedbackStats(), FeedbackWidget(), FilterSummary() (+35 more)

### Community 23 - "aiInterviewService.js"
Cohesion: 0.12
Nodes (15): InterviewResults(), scoreColor(), icons, InterviewSetup(), QUESTION_COUNTS, LiveInterview(), InterviewPage(), aiInterviewService (+7 more)

### Community 24 - "useCVExtraction.js"
Cohesion: 0.23
Nodes (11): mammoth@^1.6.0, pdfjs-dist@^3.11.174, mammoth, pdfjs-dist, useCVExtraction(), cvParserService, extractStructuredCVData(), validateCVData() (+3 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.17
Nodes (20): ActualitesDetailPage, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard(), ArticleView(), buildKPIs(), CATEGORY_STYLES (+12 more)

### Community 26 - "SignupFormValidation.js"
Cohesion: 0.32
Nodes (8): useSignupForm(), SignupService, validateDateOfBirth(), validateEmail(), validateEstablishmentCode(), validatePassword(), validatePhone(), validateStep()

### Community 27 - "LyceesPage.jsx"
Cohesion: 0.13
Nodes (13): TYPE_BADGE, TYPE_ICON, TYPE_ICON_BG, FILIERES_PRO, SERIES_TECHNO, STATUT_FILTERS, TYPE_FILTERS, CACHE (+5 more)

### Community 28 - "toaster.jsx"
Cohesion: 0.19
Nodes (11): Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport, SafeToastProvider() (+3 more)

### Community 29 - "Separator"
Cohesion: 0.07
Nodes (33): class-variance-authority@^0.7.1, class-variance-authority, @radix-ui/react-slot, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, Field() (+25 more)

### Community 30 - "useToast"
Cohesion: 0.14
Nodes (45): date-fns, EnhancedQuestionCard(), AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), FormationForm(), AdminBlog() (+37 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.09
Nodes (34): ActionButton(), QuickActions(), SettingsImportExport(), useSettingsNotifications(), DeleteAccountSection(), RgpdDataExport(), AlertDialogAction, AlertDialogCancel (+26 more)

### Community 32 - "react-helmet-async"
Cohesion: 0.12
Nodes (10): react-helmet-async, App(), EnhancedTestPage, EstablishmentLoginPage, RouteTitles(), TITLES, StructuredData(), AdaptiveTestPage() (+2 more)

### Community 33 - "categoryPageSEO"
Cohesion: 0.26
Nodes (9): BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Breadcrumbs(), routeNameMap, blogCategories, blogPosts (+1 more)

### Community 34 - "useDebounce"
Cohesion: 0.27
Nodes (5): EstablishmentSearch(), InstitutionSearchSplit(), useDebounce(), InstitutionSearchService, searchCache

### Community 35 - "matchingUtils.js"
Cohesion: 0.12
Nodes (16): MATCHING_CONFIG, advancedMatchingService, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility(), calculateValueAlignment(), detectContradictions() (+8 more)

### Community 36 - "AnalyticsDashboard.jsx"
Cohesion: 0.17
Nodes (20): AnalyticsDashboard(), DetailedStatisticsPanel(), FilterBar(), SearchBar(), RecommendationList(), CareerExplorationTab(), CareerFamilyAnalysisTab(), CareerRecommendationsTab() (+12 more)

### Community 37 - "realDataServices.test.js"
Cohesion: 0.15
Nodes (14): adaptiveTestQuestions, AdaptiveQuestionEngine, AdaptiveTestValidator, CacheService, realBlogDataService, realCareerDataService, realEstablishmentDataService, realFormationDataService (+6 more)

### Community 38 - "install-missing-components.js"
Cohesion: 0.05
Nodes (36): EDIT_MODE_STYLES, POPUP_STYLES, __dirname, __filename, inlineEditDevPlugin(), auditor, __dirname, DIST_DIR (+28 more)

### Community 39 - "EstablishmentsTable.jsx"
Cohesion: 0.13
Nodes (16): ActionButton(), EstablishmentsTable(), AdminBadge(), AdminButton(), BadgesWidget(), Pagination(), PaginationContent, PaginationEllipsis() (+8 more)

### Community 40 - "PreferencesRGPDPage.jsx"
Cohesion: 0.15
Nodes (19): CookiePreferences(), DynamicLegalContent(), LegalLayout(), navItems, RGPDPreferences(), useLegalDocument(), ConditionsGeneralesPage(), CookiePolicyPage() (+11 more)

### Community 41 - "CoverLetterRenderer.jsx"
Cohesion: 0.29
Nodes (11): CoverLetterRenderer(), CoverLetterTemplate1(), CoverLetterTemplate2(), CoverLetterTemplate3(), CoverLetterTemplate4(), CoverLetterTemplate5(), CoverLetterTemplate6(), CoverLetterTemplate7() (+3 more)

### Community 42 - "CVTemplate.jsx"
Cohesion: 0.17
Nodes (16): CVErrorBoundary, CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2(), CVTemplate3(), CVTemplate4() (+8 more)

### Community 43 - "ProfilePage.jsx"
Cohesion: 0.11
Nodes (25): AdaptiveQuestion(), ThemeSettings(), STATUS_ICONS, statuses, RadioGroup, RadioGroupItem, EDUCATION_LEVELS, INTEREST_OPTIONS (+17 more)

### Community 44 - "linkedData.js"
Cohesion: 0.27
Nodes (11): ParcoursupDetailsModal(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers(), getLinksForFormation() (+3 more)

### Community 45 - "PageHelmet"
Cohesion: 0.12
Nodes (24): AboutPage(), Blog(), Footer(), fetchAllMetiers(), MetierCard(), MetiersExplorer(), PageHelmet(), categoryPageSEO() (+16 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.12
Nodes (20): LandingHeroPage, MaintenancePage, MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings() (+12 more)

### Community 47 - "CleoPage.jsx"
Cohesion: 0.24
Nodes (6): LoadingFallback(), ChatInterface, CleoPage(), CleoProfileBuilder, cleoEngine, interviewPrefill

### Community 48 - "securityService.js"
Cohesion: 0.17
Nodes (7): SEOHead(), apiRateLimiter, auditService, RateLimiter, initializeSecurity(), rateLimitStore, securityService

### Community 49 - "selection-mode-script.js"
Cohesion: 0.20
Nodes (21): ALLOWED_PARENT_ORIGINS, createOverlay(), createSelectedOverlay(), disableSelectionMode(), enableSelectionMode(), extractDOMContext(), getComputedStyles(), getFilePathFromNode() (+13 more)

### Community 50 - "ast-utils.js"
Cohesion: 0.10
Nodes (24): @babel/generator@^7.26.3, __dirname, __filename, selectionModePlugin(), COMPONENT_BLACKLIST, __dirname, extractCodeBlocks(), __filename (+16 more)

### Community 51 - "useAuth"
Cohesion: 0.07
Nodes (32): CookieConsentBanner(), AICoachWidget(), ClusterAnalysisComponent(), CoverLettersSection(), SettingsSection(), BugReportToggle(), MetierRatingComponent(), SkeletonRating() (+24 more)

### Community 52 - "FAQPage.jsx"
Cohesion: 0.21
Nodes (6): categories, FAQCategories(), FAQHero(), FAQSearch(), faqData, FAQPage()

### Community 53 - "react-router-dom"
Cohesion: 0.07
Nodes (34): framer-motion, react-router-dom, CLEO_POSES, CleoMascot(), AIInsightsWidget(), ALL_PERKS, CountUp(), FEATURES (+26 more)

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 55 - "EstablishmentForm.jsx"
Cohesion: 0.22
Nodes (14): EstablishmentEmailsManager(), EstablishmentForm(), CVImport(), MetierErrorState(), CVUploadSection(), SetupGuide(), Alert, AlertDescription (+6 more)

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
Cohesion: 0.18
Nodes (16): EnhancedJobFilters(), FilterPanel(), CONTRACT_TYPES, ContractTypeFilter(), EXPERIENCE_LEVELS, ExperienceFilter(), LocationFilter(), normalize() (+8 more)

### Community 61 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+25 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.25
Nodes (12): CompactPreview(), CVFormDataManager(), CVTemplateGallery(), FloatingActionBar(), FormFieldGroup(), AccordionSection(), MobileFormLayout(), PreviewToggle() (+4 more)

### Community 63 - "cvFormDataService.js"
Cohesion: 0.31
Nodes (5): uuid@^14.0.1, uuid, cvFormDataService, cvSaveService, isValidUUID()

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

### Community 68 - "main.jsx"
Cohesion: 0.23
Nodes (7): ConsentGatedAnalytics(), endDrag(), findScroller(), installDragScroll(), rootElement, consentManager, cookieService

### Community 69 - "metierRecommendationService.js"
Cohesion: 0.19
Nodes (11): metierFeedbackService, DIM_LABELS, LIGHT_FIELDS, loadCatalogue(), METIER_FIELDS, metierRecommendationService, romeService, userProfileService (+3 more)

### Community 70 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 71 - "ChatInterface.jsx"
Cohesion: 0.17
Nodes (19): ChatInterface(), MessageBubble(), Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), ChoiceGroup(), ComparisonCard() (+11 more)

### Community 72 - "ProfileResultsPage.jsx"
Cohesion: 0.24
Nodes (13): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, RIASEC_META, clearTestProgress(), computeProfile(), computeProfileCode() (+5 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "auth/EnhancedSignupForm.jsx"
Cohesion: 0.47
Nodes (3): EnhancedSignupForm(), INTERESTS_LIST, SignupForm()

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

### Community 82 - "CleoProfileBuilder.jsx"
Cohesion: 0.26
Nodes (6): CleoAvatar(), CleoProfileBuilder(), CleoProfileWidget(), cleoResponseService, cleoService, ProfilingService

### Community 83 - "ProfileResultsPage.jsx"
Cohesion: 0.14
Nodes (15): DashboardOverview(), onActivate(), RIASEC_COLORS, RIASEC_LABELS, TestHistoryInline(), WidgetErrorBoundary, normalizeEducationLevel(), normalizeStatus() (+7 more)

### Community 84 - "activityService.js"
Cohesion: 0.22
Nodes (10): LOCAL_ACTIVITY_CATALOG, activityService, DIMENSION_LABELS, DOMAIN_TO_SKILL_TAGS, learningPathService, RIASEC_SKILL_MAP, localActivityProgress, readAll() (+2 more)

### Community 85 - "FormationDetailPage.jsx"
Cohesion: 0.42
Nodes (8): formationDetailSEO(), FormationCertification, FormationDebouches, FormationDetailPage(), FormationOffres, FormationProgramme, FormationStatistiques, SectionSkeleton()

### Community 86 - "AdminGdprDocs.jsx"
Cohesion: 0.40
Nodes (5): AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS

### Community 87 - "DiplomaSearch.jsx"
Cohesion: 0.36
Nodes (6): DiplomaSearch(), DiplomaSelector(), DiplomaService, formatDiplomaLevel(), getDiplomaColor(), LEVELS_OPTIONS

### Community 88 - "JobDetailPage.jsx"
Cohesion: 0.14
Nodes (23): PrepareInterviewButton(), JobDetailApplication(), JobDetailCompanyInfo(), COLOR_CLASSES, getSectionMeta(), isBulletLine(), isSectionHeader(), JobDetailDescription() (+15 more)

### Community 89 - "HelpButton.jsx"
Cohesion: 0.43
Nodes (3): HELP_SECTIONS, HelpIcon(), HelpTooltip()

### Community 90 - "constellationNodes.js"
Cohesion: 0.24
Nodes (6): constellationNodes, formationLabels, formationNodes, metierNodes, jobsDatabase, TRAIT_MAPPING

### Community 91 - "UserFilterComponent.jsx"
Cohesion: 0.24
Nodes (12): UserFilterComponent(), NotificationsSystem(), Command, CommandDialog(), CommandEmpty, CommandGroup, CommandInput, CommandItem (+4 more)

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 94 - "employerSummary.js"
Cohesion: 0.22
Nodes (15): CompanyCard(), hiringLabel(), EmployerInfo(), EmployerLogo(), departmentOf(), EmployerTile(), FeaturedEmployers(), bySiren (+7 more)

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

### Community 99 - "ResultsDisplay.jsx"
Cohesion: 0.60
Nodes (5): getScoreBg(), getScoreColor(), InfoCard(), ResultsDisplay(), ScoreCard()

### Community 100 - "ResourcesPage.jsx"
Cohesion: 0.39
Nodes (7): norm(), RESOURCES, ResourcesPage(), safeStr(), trackEvent(), TrackingService, trackPageView()

### Community 101 - "educationApi.js"
Cohesion: 0.31
Nodes (5): educationApi, normalizeLimitOffset(), normalizeSecteur(), toInt(), toStr()

### Community 103 - "OffersFormationsPage.jsx"
Cohesion: 0.10
Nodes (27): EstablishmentLinkCard(), EstablishmentStats(), StatCard(), EstablishmentStats(), getJobFamily(), JOB_FAMILIES, TrainingsSection(), CVManagement() (+19 more)

### Community 104 - "AdminUsers.jsx"
Cohesion: 0.12
Nodes (25): AdminTests(), AdminTestsExport(), AdminTestsSummaryCards(), SummaryCard(), DIM_LABELS, getTestView(), CleoSidebar(), relativeDate() (+17 more)

### Community 106 - "lucide-react"
Cohesion: 0.10
Nodes (24): lucide-react, AdaptiveTestInterface(), CareerCard(), CareerDetails(), MetierLoadingSpinner(), DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel() (+16 more)

### Community 107 - "ParentalConsentPage.jsx"
Cohesion: 0.50
Nodes (3): ParentalConsentPage, ParentalConsentPage(), ParentalConsentService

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

### Community 113 - "BlogCarousel.jsx"
Cohesion: 0.27
Nodes (6): BlogCard, BlogCarousel(), ImageOptimizer(), faqBlogArticles, getImageUrl(), getPublicBlogImageUrl()

### Community 114 - "AnalyticsCharts.jsx"
Cohesion: 0.29
Nodes (5): COLORS, ComparisonBarChart(), SkillsRadarChart(), StudentDetailAnalysis(), TemporalComparisonTool()

### Community 115 - "LearningPathPage.jsx"
Cohesion: 0.17
Nodes (12): ActivityCard(), ActivityPlayer(), CleoAvatar(), CleoVoiceStep(), FillBlank(), getDailyTip(), LearningPathPage(), MatchingGame() (+4 more)

### Community 116 - "Dashboard.jsx"
Cohesion: 0.22
Nodes (6): Dashboard(), NotificationBell(), useNotifications(), DashboardPage(), AuthDebug, debugAuth()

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

### Community 126 - "DynamicBackground.jsx"
Cohesion: 0.50
Nodes (3): DynamicBackground(), ORBS, SCROLL_PALETTES

### Community 128 - "PageTransition.jsx"
Cohesion: 0.50
Nodes (3): PageTransition(), reducedVariants, variants

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "Button"
Cohesion: 0.08
Nodes (38): BirthDateStep(), ConsentStep(), BlurredMetierCard(), AlternanceCard(), AlternanceFinder(), CookieConsent(), Goals(), ProfileSummaryWidget() (+30 more)

### Community 132 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, eslint, lint, preview, seo:audit

### Community 133 - "test-results/CareerCard.jsx"
Cohesion: 0.67
Nodes (3): CareerCard(), getRankStyles(), RIASEC_COLORS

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

### Community 143 - "TestFlowDebugger.jsx"
Cohesion: 0.43
Nodes (4): TestFlowDebugger(), getCareerStats(), incrementAction(), reinforceCareer()

### Community 145 - "RGPDCompliance.js"
Cohesion: 0.83
Nodes (3): getConsentRequirements(), isEUUser(), validateConsent()

### Community 146 - "PersonalizedPlanPage.jsx"
Cohesion: 0.10
Nodes (33): FormationPathSection(), Title(), ProgressionSection(), SUBTITLES, ACTION_BASE, buildSublabel(), getActionsForStatus(), RecommendedActionsSection() (+25 more)

### Community 150 - "web-vitals"
Cohesion: 0.67
Nodes (3): web-vitals@^4.2.4, web-vitals, reportWebVitals()

### Community 188 - "SettingsService.js"
Cohesion: 0.38
Nodes (4): AuditLoggingService, DEFAULT_SETTINGS, SettingsService, SettingsValidator

### Community 191 - "LearningRoadmap.jsx"
Cohesion: 0.47
Nodes (5): getStatus(), LearningRoadmap(), RoadmapNode(), STATUS_NODE, TYPE_ICON

### Community 211 - "CleoWidget.jsx"
Cohesion: 0.14
Nodes (20): CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), DashboardSidebar(), ALL_FEATURES, FEATURES (+12 more)

## Knowledge Gaps
- **62 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `CardContent`, `App.jsx`, `Input`, `Card`, `careerMatching.js`, `cn`, `SelectContent`, `AnimatedItem`, `package.json`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `TabsList`, `EnhancedMetierCard.jsx`, `CardDescription`, `providerConfig.jsx`, `ActualitesPage.jsx`, `DialogContent`, `Badge`, `aiInterviewService.js`, `useCVExtraction.js`, `ActualitesDetailPage.jsx`, `SignupFormValidation.js`, `LyceesPage.jsx`, `toaster.jsx`, `Separator`, `useToast`, `MyDocumentsPage.jsx`, `react-helmet-async`, `categoryPageSEO`, `useDebounce`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PreferencesRGPDPage.jsx`, `CoverLetterRenderer.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `PageHelmet`, `LandingHeroPage.jsx`, `CleoPage.jsx`, `securityService.js`, `useAuth`, `FAQPage.jsx`, `react-router-dom`, `EstablishmentForm.jsx`, `menubar.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `cvFormDataService.js`, `AdminEstablishmentDashboard.jsx`, `MarcheTravailCard.jsx`, `main.jsx`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `auth/EnhancedSignupForm.jsx`, `form.jsx`, `SortantsFormationCard.jsx`, `useJobFilters.js`, `CleoProfileBuilder.jsx`, `ProfileResultsPage.jsx`, `FormationDetailPage.jsx`, `AdminGdprDocs.jsx`, `DiplomaSearch.jsx`, `JobDetailPage.jsx`, `HelpButton.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `MobileBottomNav.jsx`, `chart.jsx`, `ResultsDisplay.jsx`, `ResourcesPage.jsx`, `OffersFormationsPage.jsx`, `AdminUsers.jsx`, `lucide-react`, `ParentalConsentPage.jsx`, `UnlockCTA.jsx`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `AnalyticsCharts.jsx`, `LearningPathPage.jsx`, `Dashboard.jsx`, `invokeEdge`, `DynamicBackground.jsx`, `PageTransition.jsx`, `Button`, `test-results/CareerCard.jsx`, `eventTracker.js`, `AuthPage.jsx`, `UpgradePlan.jsx`, `CleoPreferencesModal.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `EstablishmentMenu.jsx`, `useEstablishmentAuth`, `LearningRoadmap.jsx`, `ThemeContext.jsx`, `useFormationFilters.js`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.251) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03529411764705882 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `customSupabaseClient.js`, `CardContent`, `App.jsx`, `react`, `Input`, `Card`, `careerMatching.js`, `cn`, `SelectContent`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `package.json`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `TabsList`, `EnhancedMetierCard.jsx`, `CardDescription`, `ActualitesPage.jsx`, `DialogContent`, `Badge`, `aiInterviewService.js`, `ActualitesDetailPage.jsx`, `LyceesPage.jsx`, `toaster.jsx`, `useToast`, `MyDocumentsPage.jsx`, `categoryPageSEO`, `useDebounce`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PreferencesRGPDPage.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `PageHelmet`, `LandingHeroPage.jsx`, `CleoPage.jsx`, `useAuth`, `FAQPage.jsx`, `react-router-dom`, `EstablishmentForm.jsx`, `menubar.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `cvFormDataService.js`, `AdminEstablishmentDashboard.jsx`, `MarcheTravailCard.jsx`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `auth/EnhancedSignupForm.jsx`, `SortantsFormationCard.jsx`, `CleoProfileBuilder.jsx`, `ProfileResultsPage.jsx`, `FormationDetailPage.jsx`, `AdminGdprDocs.jsx`, `DiplomaSearch.jsx`, `JobDetailPage.jsx`, `HelpButton.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `MobileBottomNav.jsx`, `ResultsDisplay.jsx`, `ResourcesPage.jsx`, `OffersFormationsPage.jsx`, `AdminUsers.jsx`, `ParentalConsentPage.jsx`, `UnlockCTA.jsx`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `LearningPathPage.jsx`, `Dashboard.jsx`, `Button`, `test-results/CareerCard.jsx`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `EstablishmentMenu.jsx`, `useEstablishmentAuth`, `LearningRoadmap.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `CardContent` be split into smaller, more focused modules?**
  _Cohesion score 0.06828391734052111 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `CardContent`, `App.jsx`, `Input`, `Card`, `careerMatching.js`, `cn`, `SelectContent`, `AnimatedItem`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `TabsList`, `EnhancedMetierCard.jsx`, `CardDescription`, `ActualitesPage.jsx`, `DialogContent`, `Badge`, `ActualitesDetailPage.jsx`, `LyceesPage.jsx`, `useToast`, `MyDocumentsPage.jsx`, `categoryPageSEO`, `useDebounce`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PreferencesRGPDPage.jsx`, `CVTemplate.jsx`, `ProfilePage.jsx`, `linkedData.js`, `PageHelmet`, `CleoPage.jsx`, `useAuth`, `FAQPage.jsx`, `react-router-dom`, `EstablishmentForm.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `AdminEstablishmentDashboard.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `CleoProfileBuilder.jsx`, `ProfileResultsPage.jsx`, `FormationDetailPage.jsx`, `JobDetailPage.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `OffersFormationsPage.jsx`, `AdminUsers.jsx`, `ErrorBoundary`, `lucide-react`, `ParentalConsentPage.jsx`, `UnlockCTA.jsx`, `LyceeDetailPage.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `LearningPathPage.jsx`, `Dashboard.jsx`, `test-results/CareerCard.jsx`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `LearningRoadmap.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04493207941483804 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.049682875264270614 - nodes in this community are weakly interconnected._