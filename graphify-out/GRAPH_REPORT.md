# Graph Report - cle-avenir  (2026-12-23)

## Corpus Check
- 989 files · ~460,931 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 3496 nodes · 14734 edges · 209 communities (138 shown, 71 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8af01b0f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- customSupabaseClient.js
- Card
- App.jsx
- react
- useToast
- TrainingsSection.jsx
- careerMatching.js
- package.json
- cn
- SelectContent
- riasecMatchingAlgorithm.js
- AnimatedItem
- dependencies
- AdminDashboard.jsx
- SectorFilterEnhanced.jsx
- JobExplorer.jsx
- button.jsx
- EnhancedMetierCard.jsx
- personalized-plan/RecommendedMetiersSection.jsx
- SignupProgress.jsx
- ProfilePage.jsx
- DialogContent
- Badge
- InterviewPage.jsx
- react-router-dom
- ActualitesDetailPage.jsx
- SignupFormValidation.js
- LyceesPage.jsx
- toaster.jsx
- Separator
- AdminSecurity.jsx
- MyDocumentsPage.jsx
- EstablishmentDashboard.jsx
- PageHelmet
- CleoSidebar.jsx
- matchingUtils.js
- AnalyticsDashboard.jsx
- realDataServices.test.js
- install-missing-components.js
- EstablishmentsTable.jsx
- PageHelmet
- CoverLetterRenderer.jsx
- CVTemplate.jsx
- Input
- linkedData.js
- MetiersExplorer.jsx
- LandingHeroPage.jsx
- auth/EnhancedSignupForm.jsx
- securityService.js
- selection-mode-script.js
- ast-utils.js
- AccountGate.jsx
- FAQPage.jsx
- HomePage.jsx
- components.json
- providerConfig.jsx
- menubar.jsx
- gtmTracking.js
- services/matchingAlgorithm.js
- edit-mode-script.js
- EnhancedJobFilters.jsx
- devDependencies
- CVBuilderPage.jsx
- Button
- ActualitesPage.jsx
- adminAuth.js
- BlogCacheService
- MarcheTravailCard.jsx
- main.jsx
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
- mammoth
- HowItWorksPage.jsx
- utils.js
- JobDetailPage.jsx
- AdminTests.jsx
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
- Skeleton
- AdminUsers.jsx
- ErrorBoundary
- TestResultsPage.jsx
- cvFormDataService.js
- EstablishmentsTable.jsx
- LyceeDetailPage.jsx
- PasswordGenerator.jsx
- carousel.jsx
- empty.jsx
- BlogCarousel.jsx
- AnalyticsCharts.jsx
- AdminGdprDocs.jsx
- Dashboard.jsx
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
- FormationPathSection.jsx
- semanticMatchingErrorHandler.js
- ResultsDisplay.jsx
- scripts
- Card
- ProfileResultsPage.jsx
- eventTracker.js
- AuthPage.jsx
- @sentry/react
- ReportGenerationService.js
- competenciesService.js
- emailTemplates.js
- CleoPreferencesModal.jsx
- TestFlowDebugger.jsx
- RGPDCompliance.js
- PersonalizedPlanPage.jsx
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
- CVErrorBoundary
- RecommendedActionsSection.jsx
- SettingsService.js
- bcryptjs
- @dnd-kit/core@^6.1.0
- LearningRoadmap.jsx
- jspdf
- MobileBottomNav.jsx
- markdownUtils.jsx
- ThemeContext.jsx
- semanticSearchService.js
- SpontaneousApplicationFinder.jsx
- VideoSection.jsx
- useFormationFilters.js
- @dnd-kit/utilities@^3.2.2
- embla-carousel-react
- @radix-ui/react-accordion
- tailwind-merge
- @radix-ui/react-hover-card
- @radix-ui/react-navigation-menu
- @radix-ui/react-radio-group
- @radix-ui/react-tabs
- CleoWidget.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 632 edges
2. `Button` - 588 edges
3. `lucide-react` - 468 edges
4. `cn()` - 394 edges
5. `Card` - 377 edges
6. `CardContent` - 336 edges
7. `useToast()` - 266 edges
8. `Badge()` - 260 edges
9. `customSupabaseClient` - 217 edges
10. `CardHeader` - 209 edges

## Surprising Connections (you probably didn't know these)
- `ProtectedAdminRoute()` --calls--> `useAuth()`  [EXTRACTED]
  src/lib/ProtectedAdminRoute.jsx → src/contexts/SupabaseAuthContext.jsx
- `ParentalConsentPage()` --calls--> `Button`  [EXTRACTED]
  src/pages/ParentalConsentPage.jsx → src/components/ui/button.jsx
- `AdaptiveTestPage()` --calls--> `AdaptiveTestInterface()`  [EXTRACTED]
  src/pages/AdaptiveTestPage.jsx → src/components/adaptive-test/AdaptiveTestInterface.jsx
- `fetchOnisepLycees()` --calls--> `invokeEdge()`  [EXTRACTED]
  src/services/onisepLyceeService.js → src/lib/edgeFunctions.js
- `Empty()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/empty.jsx → src/lib/utils.js

## Import Cycles
- None detected.

## Communities (209 total, 71 thin omitted)

### Community 0 - "customSupabaseClient.js"
Cohesion: 0.04
Nodes (39): useCVUpload(), customSupabaseClient, initialRomeMetiers, aiAssessmentService, AICoachService, CareerFamilyAnalysisService, EstablishmentActivityService, EstablishmentCareerExplorationService (+31 more)

### Community 1 - "Card"
Cohesion: 0.06
Nodes (75): recharts, AdminAnalytics(), AdminCompliance(), CHECKLIST, AdminMonitoring(), AdminOverview(), COLORS, EstablishmentCharts() (+67 more)

### Community 2 - "App.jsx"
Cohesion: 0.04
Nodes (82): AboutPage, AccountPage, ActionPlanPage, ActualitesDetailPage, AdminAnalyticsDashboard, AdminDashboardPage, AdminMetiers, AdminSettingsPage (+74 more)

### Community 3 - "react"
Cohesion: 0.04
Nodes (11): react, BlurredMatches(), UnlockCTA(), BlogLoadingState(), SkeletonBlogCard(), ResultsSection(), stats, MarketTrends() (+3 more)

### Community 4 - "useToast"
Cohesion: 0.10
Nodes (30): EnhancedQuestionCard(), EtablissementsTab(), AdminEstablishments(), AdminWiki(), PlusIcon(), EstablishmentCodeManager(), EstablishmentEmailsManager(), EstablishmentForm() (+22 more)

### Community 5 - "TrainingsSection.jsx"
Cohesion: 0.33
Nodes (9): getJobFamily(), JOB_FAMILIES, TrainingsSection(), assignMockSector(), fetchFormations(), getFormationById(), getJobDetails(), searchJobs() (+1 more)

### Community 6 - "careerMatching.js"
Cohesion: 0.08
Nodes (49): AdaptiveTestResults(), ResultsHeader(), RecommendedJobs(), quickMatchTest(), testCareerMatching(), buildReasons(), cacheGet(), cacheSet() (+41 more)

### Community 7 - "package.json"
Cohesion: 0.05
Nodes (42): clsx@^2.1.1, @emotion/is-prop-valid@^1.2.1, query-string@^9.0.0, @radix-ui/react-aspect-ratio@^1.1.8, @radix-ui/react-checkbox@^1.0.4, @radix-ui/react-context-menu@^2.2.16, @radix-ui/react-dropdown-menu@^2.0.5, @radix-ui/react-label@^2.0.2 (+34 more)

### Community 8 - "cn"
Cohesion: 0.05
Nodes (60): QuestionChoice(), EstablishmentMenu(), MenuItem(), Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList (+52 more)

### Community 9 - "SelectContent"
Cohesion: 0.08
Nodes (58): ALLOWED_TYPES, BlogForm(), FormationForm(), MetierForm(), OffreForm(), AdminDataRequests(), formatDate(), isLate() (+50 more)

### Community 10 - "riasecMatchingAlgorithm.js"
Cohesion: 0.06
Nodes (36): AdaptiveOrientationTest(), questionIcons, CAREERS, questions, RIASEC_DESCRIPTIONS, generateDetailedResults(), buildUserVector(), calculateDomainBonus() (+28 more)

### Community 11 - "AnimatedItem"
Cohesion: 0.11
Nodes (36): AudienceSection(), SEGMENTS, B2BSection(), BenefitsStatsSection(), CountUp(), STATS, FinalCTASection(), HeroMapSection() (+28 more)

### Community 12 - "dependencies"
Cohesion: 0.04
Nodes (52): dependencies, @babel/parser@^7.26.3, @babel/traverse@^7.26.4, @babel/types@^7.26.3, cmdk@^1.1.1, date-fns@^4.1.0, @dnd-kit/sortable@^8.0.0, @emailjs/browser@^3.12.1 (+44 more)

### Community 13 - "AdminDashboard.jsx"
Cohesion: 0.14
Nodes (24): AdminAnalytics, AdminCompliance, AdminContent, AdminDashboard(), AdminDashboardLoader(), AdminDataRequests, AdminEstablishments, AdminGdprDocs (+16 more)

### Community 14 - "SectorFilterEnhanced.jsx"
Cohesion: 0.16
Nodes (21): DebugResponsesSection(), DataUsageExplainer(), FAQAccordion(), FormationFilters(), SectorFilterEnhanced(), FAQ(), AccordionContent, AccordionItem (+13 more)

### Community 15 - "JobExplorer.jsx"
Cohesion: 0.22
Nodes (15): CompanySectorFilter(), SECTORS, JobCardSkeleton(), Pagination(), ResultsSummary(), ALL_SECTOR_ROMES, AlternanceJobCard(), AlternanceTab() (+7 more)

### Community 16 - "button.jsx"
Cohesion: 0.21
Nodes (18): AdminBlog(), AdminSettings(), AuthorizedEmails(), EstablishmentEditForm(), useSettingsNotifications(), TestGateModal(), ActivityCard(), CleoActivitySystem() (+10 more)

### Community 17 - "EnhancedMetierCard.jsx"
Cohesion: 0.22
Nodes (14): TopMatches(), EnhancedMetierCard(), formatSalaryLabel(), RomeBadge(), SalaryBadge(), SectorBadge(), getMetierIconConfig(), MetierCardIcon() (+6 more)

### Community 18 - "personalized-plan/RecommendedMetiersSection.jsx"
Cohesion: 0.28
Nodes (11): getEducationGap(), MetierCard(), RecommendedMetiersSection(), RIASEC_LABEL, Title(), EDUCATION_ORDER, getAccessibilityLabel(), getFormationLevel() (+3 more)

### Community 20 - "ProfilePage.jsx"
Cohesion: 0.18
Nodes (12): GoogleIcon(), SCOPES, CARD_COLORS, CONSTRAINTS, INTERESTS, PillToggle(), ProfilePage(), StepProgress() (+4 more)

### Community 21 - "DialogContent"
Cohesion: 0.15
Nodes (32): ShareResults(), AdminGdprOps(), AdminOpsCenter(), EstablishmentModal(), AdminTestsDetailModal(), UserManagement(), BugReportButton(), BugReportDialog() (+24 more)

### Community 22 - "Badge"
Cohesion: 0.06
Nodes (46): ProfileSnapshot(), AdminLogs(), AdminSupport(), SettingsPreview(), ContextPanel(), AIInsightsWidget(), JobsSection(), EtablissementsSearch() (+38 more)

### Community 23 - "InterviewPage.jsx"
Cohesion: 0.05
Nodes (38): InterviewResults(), scoreColor(), icons, InterviewSetup(), QUESTION_COUNTS, LiveInterview(), LOCAL_ACTIVITY_CATALOG, InterviewPage() (+30 more)

### Community 24 - "react-router-dom"
Cohesion: 0.12
Nodes (15): react-router-dom, SettingsSection(), BugReportToggle(), Footer(), Header(), RGPDNotice(), FooterBackgroundGradient(), TextHoverEffect() (+7 more)

### Community 25 - "ActualitesDetailPage.jsx"
Cohesion: 0.14
Nodes (22): CURATED_ARTICLES, ActualitesDetailPage(), ARTICLE_CHARTS, ArticleChart(), ArticleKPICard(), ArticleView(), buildKPIs(), CATEGORY_STYLES (+14 more)

### Community 26 - "SignupFormValidation.js"
Cohesion: 0.32
Nodes (8): useSignupForm(), SignupService, validateDateOfBirth(), validateEmail(), validateEstablishmentCode(), validatePassword(), validatePhone(), validateStep()

### Community 27 - "LyceesPage.jsx"
Cohesion: 0.13
Nodes (13): TYPE_BADGE, TYPE_ICON, TYPE_ICON_BG, FILIERES_PRO, SERIES_TECHNO, STATUT_FILTERS, TYPE_FILTERS, CACHE (+5 more)

### Community 28 - "toaster.jsx"
Cohesion: 0.21
Nodes (12): class-variance-authority@^0.7.1, class-variance-authority, Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, toastVariants (+4 more)

### Community 29 - "Separator"
Cohesion: 0.08
Nodes (30): @radix-ui/react-slot@^1.0.2, @radix-ui/react-slot, ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, Field(), FieldContent() (+22 more)

### Community 30 - "AdminSecurity.jsx"
Cohesion: 0.30
Nodes (21): AdminBlogManager(), AdminFormationManager(), AdminMetierManager(), AdminOffreManager(), AdminLegalVersions(), SLUG_LABELS, AdminSecurity(), SEVERITY_CONFIG (+13 more)

### Community 31 - "MyDocumentsPage.jsx"
Cohesion: 0.07
Nodes (41): AdminEstablishmentDashboard(), ConnectionActivityChart(), DashboardStats(), StatCard(), EstablishmentInfo(), InfoRow(), InscriptionGrowthChart(), COLORS (+33 more)

### Community 32 - "EstablishmentDashboard.jsx"
Cohesion: 0.20
Nodes (16): CVImport(), EstablishmentLoginForm(), SetupGuide(), Alert, AlertDescription, AlertTitle, alertVariants, useEstablishmentAuth() (+8 more)

### Community 33 - "PageHelmet"
Cohesion: 0.15
Nodes (17): AboutPage(), Blog(), BlogPost(), buildShareUrls(), estimateReadTime(), stripHtml(), Breadcrumbs(), routeNameMap (+9 more)

### Community 34 - "CleoSidebar.jsx"
Cohesion: 0.21
Nodes (13): date-fns, AdminTestsExport(), CleoSidebar(), relativeDate(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel (+5 more)

### Community 35 - "matchingUtils.js"
Cohesion: 0.11
Nodes (20): DIMENSION_LABELS, ConfidenceIndicator(), MATCHING_CONFIG, advancedMatchingService, calculateConsistency(), calculateInterestAlignment(), calculateRiasecSimilarity(), calculateSkillCompatibility() (+12 more)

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
Cohesion: 0.16
Nodes (9): TestCompletionIndicator(), AdminBadge(), AdminButton(), BadgesWidget(), SocialMediaShare(), TooltipContent, socialMediaService, getUserProfile() (+1 more)

### Community 40 - "PageHelmet"
Cohesion: 0.14
Nodes (19): CookiePreferences(), DynamicLegalContent(), LegalLayout(), navItems, RGPDPreferences(), useLegalDocument(), ConditionsGeneralesPage(), CookiePolicyPage() (+11 more)

### Community 41 - "CoverLetterRenderer.jsx"
Cohesion: 0.29
Nodes (11): CoverLetterRenderer(), CoverLetterTemplate1(), CoverLetterTemplate2(), CoverLetterTemplate3(), CoverLetterTemplate4(), CoverLetterTemplate5(), CoverLetterTemplate6(), CoverLetterTemplate7() (+3 more)

### Community 42 - "CVTemplate.jsx"
Cohesion: 0.24
Nodes (15): CVTemplate(), CVTemplateWrapper(), DEFAULT_CV_DATA, CVTemplate1(), CVTemplate2(), CVTemplate3(), CVTemplate4(), CVTemplate5() (+7 more)

### Community 43 - "Input"
Cohesion: 0.12
Nodes (34): AdaptiveQuestion(), ColorSettings(), GeneralSettings(), MaintenanceSettings(), ThemeSettings(), AuthModal(), ProfileEditor(), SearchBar() (+26 more)

### Community 44 - "linkedData.js"
Cohesion: 0.27
Nodes (11): ParcoursupDetailsModal(), CAREER_TO_FORMATIONS, filterFormationsByCareer(), getFormationsForEmploi(), getFormationsForMetier(), getLinkedEmplois(), getLinkedMetiers(), getLinksForFormation() (+3 more)

### Community 45 - "MetiersExplorer.jsx"
Cohesion: 0.18
Nodes (14): fetchAllMetiers(), MetierCard(), MetiersExplorer(), contractLabel(), formatDate(), JobCard(), DOMAIN_SALARY, EDU_MULT (+6 more)

### Community 46 - "LandingHeroPage.jsx"
Cohesion: 0.14
Nodes (18): MaintenancePage, MaintenanceCountdown(), MaintenancePage(), defaultSettings, SystemSettingsContext, SystemSettingsProvider(), useSystemSettings(), AreaChart() (+10 more)

### Community 47 - "auth/EnhancedSignupForm.jsx"
Cohesion: 0.47
Nodes (3): EnhancedSignupForm(), INTERESTS_LIST, SignupForm()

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
Cohesion: 0.20
Nodes (13): ParentalConsentPage, AccountGate(), BirthDateStep(), ConsentStep(), ProtectedAdminRoute(), birthDateError(), calculateAge(), CONSENT_AGE (+5 more)

### Community 52 - "FAQPage.jsx"
Cohesion: 0.24
Nodes (6): categories, FAQCategories(), FAQHero(), FAQSearch(), faqData, FAQPage()

### Community 53 - "HomePage.jsx"
Cohesion: 0.12
Nodes (21): CLEO_POSES, CleoMascot(), ALL_PERKS, CountUp(), FEATURES, generateRandomRiasecProfile(), HomePage(), NewsPreview (+13 more)

### Community 54 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 55 - "providerConfig.jsx"
Cohesion: 0.06
Nodes (36): pdfjs-dist, CVDataReview(), CVUploadSection(), StripeProvider(), SafeToastProvider(), ToastDebugPanel(), ToastErrorBoundary, NotificationProvider() (+28 more)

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
Cohesion: 0.14
Nodes (17): AdminSidebar(), EnhancedJobFilters(), FilterPanel(), CONTRACT_TYPES, ContractTypeFilter(), EXPERIENCE_LEVELS, ExperienceFilter(), LocationFilter() (+9 more)

### Community 61 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, autoprefixer@^10.4.16, eslint@^8.57.1, eslint-config-react-app@^7.0.1, eslint-import-resolver-alias@^1.1.2, eslint-plugin-import@^2.31.0, eslint-plugin-react@^7.37.3, eslint-plugin-react-hooks@^5.1.0 (+25 more)

### Community 62 - "CVBuilderPage.jsx"
Cohesion: 0.27
Nodes (12): CompactPreview(), CVFormDataManager(), CVTemplateGallery(), FloatingActionBar(), FormFieldGroup(), AccordionSection(), MobileFormLayout(), PreviewToggle() (+4 more)

### Community 63 - "Button"
Cohesion: 0.05
Nodes (52): EstablishmentLinkCard(), BlurredMetierCard(), ActionButton(), EstablishmentActions(), ProfessionsVerification(), CookieConsent(), CookieConsentBanner(), AICoachWidget() (+44 more)

### Community 64 - "ActualitesPage.jsx"
Cohesion: 0.10
Nodes (16): react-helmet-async, ActualitesPage, App(), EnhancedTestPage, EstablishmentLoginPage, MetaTags(), RouteTitles(), TITLES (+8 more)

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
Cohesion: 0.18
Nodes (12): useMetierFeedback(), metierFeedbackService, DIM_LABELS, LIGHT_FIELDS, loadCatalogue(), METIER_FIELDS, metierRecommendationService, romeService (+4 more)

### Community 70 - "FormationDetailsPanel.jsx"
Cohesion: 0.31
Nodes (9): Bar(), fmt(), FormationDetailsPanel(), keywordsOf(), norm(), pct(), Section(), StatCard() (+1 more)

### Community 71 - "ChatInterface.jsx"
Cohesion: 0.13
Nodes (25): framer-motion, ChatInterface(), MessageBubble(), Cleo(), FIELD_LABELS, InteractiveResponse(), renderSimpleMarkdown(), CleoAvatar() (+17 more)

### Community 72 - "ProfileResultsPage.jsx"
Cohesion: 0.25
Nodes (12): testPageSEO(), optimizedQuestions, OPTIONS, RIASEC_MAX_POSSIBLE, clearTestProgress(), computeProfile(), computeProfileCode(), computeProfileMeta() (+4 more)

### Community 73 - "metierScoringService.js"
Cohesion: 0.23
Nodes (8): ANSWER_TO_METIER_MAPPING, ANSWER_WEIGHTS, METIER_CRITERIA, QUESTION_CATEGORIES, calculateMetierScore(), getMatchingExplanation(), matchMetiersToAnswers(), testMatchingConsistency()

### Community 74 - "geoService.js"
Cohesion: 0.73
Nodes (5): fromGeoApi(), fromGeoplateforme(), getJson(), isValid(), searchCommunes()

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

### Community 82 - "MetierDetailPage.jsx"
Cohesion: 0.12
Nodes (11): mockMetiers, formationService, getCachedMetier(), isCacheExpired(), setCachedMetier(), RIASEC_LEXICON, getFormationById(), queueRequest() (+3 more)

### Community 83 - "CardTitle"
Cohesion: 0.12
Nodes (21): lucide-react, CareerCard(), CareerDetails(), TestProgressBar(), AdminLaunchControl(), CleoProfileWidget(), MetierMatcher(), ProfileCompletionChecklist() (+13 more)

### Community 86 - "HowItWorksPage.jsx"
Cohesion: 0.18
Nodes (12): classics, moderns, CTASection(), FiveSteps(), steps, features, WhyChooseSection(), LoadingFallback() (+4 more)

### Community 87 - "utils.js"
Cohesion: 0.11
Nodes (16): HELP_SECTIONS, CleoModeSelector(), modes, DiplomaSearch(), DiplomaSelector(), EstablishmentSearch(), HelpIcon(), HelpTooltip() (+8 more)

### Community 88 - "JobDetailPage.jsx"
Cohesion: 0.12
Nodes (23): FormationCard(), PrepareInterviewButton(), JobDetailApplication(), JobDetailCompanyInfo(), COLOR_CLASSES, getSectionMeta(), isBulletLine(), isSectionHeader() (+15 more)

### Community 89 - "AdminTests.jsx"
Cohesion: 0.41
Nodes (7): AdminTests(), AdminTestsSummaryCards(), SummaryCard(), AdminTestsTable(), DIM_LABELS, getTestView(), HelpButton()

### Community 90 - "constellationNodes.js"
Cohesion: 0.24
Nodes (6): constellationNodes, formationLabels, formationNodes, metierNodes, jobsDatabase, TRAIT_MAPPING

### Community 91 - "UserFilterComponent.jsx"
Cohesion: 0.36
Nodes (10): UserFilterComponent(), Command, CommandDialog(), CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList (+2 more)

### Community 92 - "careerProfileEmbeddingsService.js"
Cohesion: 0.33
Nodes (5): careerProfileEmbeddingsService, embeddingsCacheService, embeddingService, semanticMatchingService, semanticResultsAnalyzer

### Community 94 - "employerSummary.js"
Cohesion: 0.22
Nodes (15): CompanyCard(), hiringLabel(), EmployerInfo(), EmployerLogo(), departmentOf(), EmployerTile(), FeaturedEmployers(), bySiren (+7 more)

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
Cohesion: 0.53
Nodes (5): norm(), RESOURCES, ResourcesPage(), safeStr(), trackPageView()

### Community 101 - "educationApi.js"
Cohesion: 0.31
Nodes (5): educationApi, normalizeLimitOffset(), normalizeSecteur(), toInt(), toStr()

### Community 103 - "Skeleton"
Cohesion: 0.39
Nodes (5): EstablishmentStats(), StatCard(), ImageLoader(), Skeleton(), SkeletonRow()

### Community 104 - "AdminUsers.jsx"
Cohesion: 0.50
Nodes (7): AdminUsers(), UserDetailModal(), MessagingSystem(), PersonalSection(), Avatar, AvatarFallback, AvatarImage

### Community 106 - "TestResultsPage.jsx"
Cohesion: 0.11
Nodes (20): AdaptiveTestInterface(), MetierErrorState(), MetierLoadingSpinner(), DEMAND_LABELS, generateMatchExplanation(), getCompatibilityLabel(), GROWTH_LABELS, MetierCard() (+12 more)

### Community 107 - "cvFormDataService.js"
Cohesion: 0.31
Nodes (5): uuid@^14.0.1, uuid, cvFormDataService, cvSaveService, isValidUUID()

### Community 108 - "EstablishmentsTable.jsx"
Cohesion: 0.51
Nodes (8): EstablishmentsTable(), Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationNext(), PaginationPrevious()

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

### Community 115 - "AdminGdprDocs.jsx"
Cohesion: 0.40
Nodes (5): AdminGdprDocs(), CATEGORY_COLORS, DocCard(), GDPR_DOCS, INTERNAL_DOCS

### Community 116 - "Dashboard.jsx"
Cohesion: 0.23
Nodes (8): DashboardPage, Dashboard(), DashboardSidebar(), NotificationBell(), useNotifications(), useNavigation(), DashboardPage(), debugAuth()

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

### Community 128 - "FormationPathSection.jsx"
Cohesion: 0.27
Nodes (8): FormationPathSection(), Title(), EDUCATION_LABELS, ACRONYM_MAP, DEGREE_PREFIXES, DOMAIN_HINTS, extractFormationKeywords(), STOPWORDS

### Community 129 - "semanticMatchingErrorHandler.js"
Cohesion: 0.40
Nodes (3): ErrorTypes, SemanticMatchingError, SemanticMatchingErrorHandler

### Community 131 - "ResultsDisplay.jsx"
Cohesion: 0.60
Nodes (5): getScoreBg(), getScoreColor(), InfoCard(), ResultsDisplay(), ScoreCard()

### Community 132 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, eslint, lint, preview, seo:audit

### Community 133 - "Card"
Cohesion: 0.09
Nodes (21): UserProfilePreview(), CleoQuiz(), InteractiveComparison(), RecommendationCarousel(), SwipeCard(), QuickStats(), CurrentPlanContent(), CurrentPlanSection() (+13 more)

### Community 134 - "ProfileResultsPage.jsx"
Cohesion: 0.33
Nodes (7): RIASEC_META, useTestResults(), calcCompletion(), PROFILE_FIELDS, ProfileResultsPage(), RIASEC_META, RiasecChart()

### Community 135 - "eventTracker.js"
Cohesion: 0.31
Nodes (4): NotificationContext, EventTracker, NotificationService, WeeklyReportService

### Community 136 - "AuthPage.jsx"
Cohesion: 0.33
Nodes (7): AuthLayout(), AuthTabs(), FormInput, LoginForm(), PasswordInput(), AuthPage(), authStyles

### Community 139 - "competenciesService.js"
Cohesion: 0.50
Nodes (3): competenciesService, HARD_SKILLS_DICT, SOFT_SKILLS_DICT

### Community 140 - "emailTemplates.js"
Cohesion: 0.67
Nodes (3): emailTemplates, escapeAttr(), escapeHtml()

### Community 142 - "CleoPreferencesModal.jsx"
Cohesion: 0.30
Nodes (9): CleoPreferencesModal(), DEFAULT_PREFERENCES, loadPreferences(), OptionCard(), savePreferences(), SectionTitle(), ToggleRow(), Switch (+1 more)

### Community 143 - "TestFlowDebugger.jsx"
Cohesion: 0.43
Nodes (4): TestFlowDebugger(), getCareerStats(), incrementAction(), reinforceCareer()

### Community 145 - "RGPDCompliance.js"
Cohesion: 0.83
Nodes (3): getConsentRequirements(), isEUUser(), validateConsent()

### Community 146 - "PersonalizedPlanPage.jsx"
Cohesion: 0.20
Nodes (8): ProgressionSection(), SUBTITLES, RiasecProfileSection(), useUserProfile(), PersonalizedPlanPage(), planService, getStatusContext(), getTestDataFromSource()

### Community 148 - "DynamicBackground.jsx"
Cohesion: 0.50
Nodes (3): DynamicBackground(), ORBS, SCROLL_PALETTES

### Community 149 - "PageTransition.jsx"
Cohesion: 0.50
Nodes (3): PageTransition(), reducedVariants, variants

### Community 150 - "web-vitals"
Cohesion: 0.67
Nodes (3): web-vitals@^4.2.4, web-vitals, reportWebVitals()

### Community 187 - "RecommendedActionsSection.jsx"
Cohesion: 0.38
Nodes (6): ACTION_BASE, buildSublabel(), getActionsForStatus(), RecommendedActionsSection(), RIASEC_TRAIT, STATUS_LABEL

### Community 188 - "SettingsService.js"
Cohesion: 0.38
Nodes (4): AuditLoggingService, DEFAULT_SETTINGS, SettingsService, SettingsValidator

### Community 191 - "LearningRoadmap.jsx"
Cohesion: 0.47
Nodes (5): getStatus(), LearningRoadmap(), RoadmapNode(), STATUS_NODE, TYPE_ICON

### Community 193 - "MobileBottomNav.jsx"
Cohesion: 0.40
Nodes (5): EXPLORE_MENU, EXPLORE_PATHS, MobileBottomNav(), PROFILE_PATHS, startsWithAny()

### Community 194 - "markdownUtils.jsx"
Cohesion: 0.60
Nodes (5): isTrustedHref(), mergeListLines(), parseBoldItalic(), parseInline(), renderMarkdown()

### Community 211 - "CleoWidget.jsx"
Cohesion: 0.15
Nodes (18): CleoPage, CLEO_FEATURES, CleoWidget(), INITIAL_SUGGESTIONS, TypingIndicator(), UpgradePanel(), ALL_FEATURES, FEATURES (+10 more)

## Knowledge Gaps
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `customSupabaseClient.js`, `Card`, `App.jsx`, `useToast`, `TrainingsSection.jsx`, `careerMatching.js`, `package.json`, `cn`, `SelectContent`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `button.jsx`, `EnhancedMetierCard.jsx`, `personalized-plan/RecommendedMetiersSection.jsx`, `SignupProgress.jsx`, `ProfilePage.jsx`, `DialogContent`, `Badge`, `InterviewPage.jsx`, `react-router-dom`, `ActualitesDetailPage.jsx`, `SignupFormValidation.js`, `LyceesPage.jsx`, `toaster.jsx`, `Separator`, `AdminSecurity.jsx`, `MyDocumentsPage.jsx`, `EstablishmentDashboard.jsx`, `PageHelmet`, `CleoSidebar.jsx`, `matchingUtils.js`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PageHelmet`, `CoverLetterRenderer.jsx`, `CVTemplate.jsx`, `Input`, `linkedData.js`, `MetiersExplorer.jsx`, `LandingHeroPage.jsx`, `auth/EnhancedSignupForm.jsx`, `securityService.js`, `AccountGate.jsx`, `FAQPage.jsx`, `HomePage.jsx`, `providerConfig.jsx`, `menubar.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `Button`, `ActualitesPage.jsx`, `MarcheTravailCard.jsx`, `main.jsx`, `metierRecommendationService.js`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `form.jsx`, `SortantsFormationCard.jsx`, `useJobFilters.js`, `CardTitle`, `HowItWorksPage.jsx`, `utils.js`, `JobDetailPage.jsx`, `AdminTests.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `UpgradePlan.jsx`, `chart.jsx`, `input-group.jsx`, `ResourcesPage.jsx`, `Skeleton`, `AdminUsers.jsx`, `ErrorBoundary`, `TestResultsPage.jsx`, `cvFormDataService.js`, `EstablishmentsTable.jsx`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `AnalyticsCharts.jsx`, `AdminGdprDocs.jsx`, `Dashboard.jsx`, `invokeEdge`, `DashboardOverview.jsx`, `FormationPathSection.jsx`, `ResultsDisplay.jsx`, `Card`, `ProfileResultsPage.jsx`, `eventTracker.js`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `DynamicBackground.jsx`, `PageTransition.jsx`, `CVErrorBoundary`, `RecommendedActionsSection.jsx`, `LearningRoadmap.jsx`, `MobileBottomNav.jsx`, `markdownUtils.jsx`, `ThemeContext.jsx`, `SpontaneousApplicationFinder.jsx`, `VideoSection.jsx`, `useFormationFilters.js`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.233) - this node is a cross-community bridge._
- **Should `customSupabaseClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.035527690700104496 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `CardTitle` to `customSupabaseClient.js`, `Card`, `App.jsx`, `react`, `useToast`, `TrainingsSection.jsx`, `careerMatching.js`, `package.json`, `cn`, `SelectContent`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `dependencies`, `AdminDashboard.jsx`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `button.jsx`, `EnhancedMetierCard.jsx`, `personalized-plan/RecommendedMetiersSection.jsx`, `SignupProgress.jsx`, `ProfilePage.jsx`, `DialogContent`, `Badge`, `InterviewPage.jsx`, `react-router-dom`, `ActualitesDetailPage.jsx`, `LyceesPage.jsx`, `toaster.jsx`, `AdminSecurity.jsx`, `MyDocumentsPage.jsx`, `EstablishmentDashboard.jsx`, `PageHelmet`, `CleoSidebar.jsx`, `matchingUtils.js`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PageHelmet`, `CVTemplate.jsx`, `Input`, `linkedData.js`, `MetiersExplorer.jsx`, `LandingHeroPage.jsx`, `auth/EnhancedSignupForm.jsx`, `AccountGate.jsx`, `FAQPage.jsx`, `HomePage.jsx`, `providerConfig.jsx`, `menubar.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `Button`, `ActualitesPage.jsx`, `MarcheTravailCard.jsx`, `FormationDetailsPanel.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `SortantsFormationCard.jsx`, `HowItWorksPage.jsx`, `utils.js`, `JobDetailPage.jsx`, `AdminTests.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `navigation-menu.jsx`, `ImprovedSignupProgressBar.jsx`, `ResourcesPage.jsx`, `Skeleton`, `AdminUsers.jsx`, `ErrorBoundary`, `TestResultsPage.jsx`, `cvFormDataService.js`, `EstablishmentsTable.jsx`, `LyceeDetailPage.jsx`, `PasswordGenerator.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `AdminGdprDocs.jsx`, `Dashboard.jsx`, `DashboardOverview.jsx`, `FormationPathSection.jsx`, `ResultsDisplay.jsx`, `Card`, `ProfileResultsPage.jsx`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `TestFlowDebugger.jsx`, `PersonalizedPlanPage.jsx`, `CVErrorBoundary`, `RecommendedActionsSection.jsx`, `LearningRoadmap.jsx`, `MobileBottomNav.jsx`, `SpontaneousApplicationFinder.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `Card` be split into smaller, more focused modules?**
  _Cohesion score 0.06443098897686694 - nodes in this community are weakly interconnected._
- **Why does `Button` connect `Button` to `Card`, `App.jsx`, `react`, `useToast`, `TrainingsSection.jsx`, `careerMatching.js`, `cn`, `SelectContent`, `riasecMatchingAlgorithm.js`, `AnimatedItem`, `SectorFilterEnhanced.jsx`, `JobExplorer.jsx`, `button.jsx`, `EnhancedMetierCard.jsx`, `personalized-plan/RecommendedMetiersSection.jsx`, `ProfilePage.jsx`, `DialogContent`, `Badge`, `InterviewPage.jsx`, `react-router-dom`, `ActualitesDetailPage.jsx`, `LyceesPage.jsx`, `AdminSecurity.jsx`, `MyDocumentsPage.jsx`, `EstablishmentDashboard.jsx`, `PageHelmet`, `CleoSidebar.jsx`, `AnalyticsDashboard.jsx`, `EstablishmentsTable.jsx`, `PageHelmet`, `Input`, `linkedData.js`, `MetiersExplorer.jsx`, `AccountGate.jsx`, `FAQPage.jsx`, `HomePage.jsx`, `providerConfig.jsx`, `EnhancedJobFilters.jsx`, `CVBuilderPage.jsx`, `ActualitesPage.jsx`, `ChatInterface.jsx`, `ProfileResultsPage.jsx`, `CardTitle`, `HowItWorksPage.jsx`, `utils.js`, `JobDetailPage.jsx`, `AdminTests.jsx`, `UserFilterComponent.jsx`, `employerSummary.js`, `input-group.jsx`, `AdminUsers.jsx`, `ErrorBoundary`, `TestResultsPage.jsx`, `EstablishmentsTable.jsx`, `LyceeDetailPage.jsx`, `carousel.jsx`, `BlogCarousel.jsx`, `Dashboard.jsx`, `DashboardOverview.jsx`, `FormationPathSection.jsx`, `Card`, `ProfileResultsPage.jsx`, `AuthPage.jsx`, `CleoPreferencesModal.jsx`, `TestFlowDebugger.jsx`, `CVErrorBoundary`, `RecommendedActionsSection.jsx`, `LearningRoadmap.jsx`, `SpontaneousApplicationFinder.jsx`, `CleoWidget.jsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.043945068664169785 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.04499274310595065 - nodes in this community are weakly interconnected._