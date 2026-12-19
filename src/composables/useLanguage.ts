import { ref, onMounted } from 'vue';

export type Language = 'en' | 'jp';
export type ProjectCategory = 'all' | 'japan' | 'enterprise' | 'automation';

export interface SystemProject {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: string;
  domain: string;
  period: string;
  role: string;
  desc: string;
  impact: string;
  stack: string[];
  icon: 'layers' | 'shield' | 'factory' | 'wallet' | 'cpu' | 'globe';
  architecture?: {
    client: string;
    server: string;
    data: string;
  };
  highlights?: string[];
  challenge?: string;
}

const minCollaPeriod = '2025/07 – 2026/04';

const currentRole = {
  en: {
    period: 'Present',
    role: 'Full Stack Developer',
    company: 'Software company · Tokyo, Japan',
    summary: 'Web and cloud application development.',
    desc: 'I develop web and cloud applications across the frontend and backend. The company works in cloud communications, information security and real-time systems, including WebRTC.',
    tags: ['Web applications', 'Cloud applications'],
  },
  jp: {
    period: '現在',
    role: 'フルスタック開発エンジニア',
    company: '東京のソフトウェア企業',
    summary: 'Web・クラウドアプリの開発。',
    desc: 'Web・クラウドアプリケーションのフロントエンドとバックエンドを開発しています。勤務先はクラウド通信、情報セキュリティ、WebRTCを含むリアルタイム通信システムを手がけています。',
    tags: ['Webアプリケーション', 'クラウドアプリケーション'],
  },
};

export const translations = {
  en: {
    details: 'Details',
    nav: {
      home: 'Home',
      about: 'Profile',
      projects: 'Systems',
      products: 'Products',
      skills: 'Stack',
      contact: 'Contact'
    },
    hero: {
      badge: 'Available for Software Engineering Opportunities',
      role: 'Full Stack Software Engineer',
      title1: 'Thant Zin Lin',
      desc: 'Tokyo-based engineer with 5 years of experience architecting high-reliability enterprise web platforms, APIs, and automated systems using Vue.js, Node.js, C#, and Java.',
      ctaPrimary: 'Explore Systems',
      ctaSecondary: 'Download CV',
      copyEmail: 'Copy Email',
      emailCopied: 'Email copied to clipboard',
      location: 'Tokyo · JST',
      metrics: [
        { value: '5+ Yrs', label: 'Production Experience' },
        { value: '7+', label: 'Enterprise Systems' },
        { value: 'JP / EN', label: 'Bilingual Teams', mobileLabel: 'Bilingual Teamwork' }
      ]
    },
    about: {
      badge: 'Profile',
      title: 'Engineering dependable systems with clarity and precision.',
      desc: 'Over 5 years across Japan and Myanmar, I have worked on Okta identity & authentication platforms, internal collaboration tools, online examination systems, manufacturing trackers, and HR/payroll suites. I prioritize clean architecture, SQL query performance, and transparent Ho-Ren-So teamwork.',
      stats: {
        expLabel: 'Experience',
        expValue: '5 Years',
        eduLabel: 'Degree',
        eduValue: 'B.C.Sc',
        locLabel: 'Location',
        locValue: 'Tokyo, JP'
      },
      features: {
        code: {
          title: 'Ownership & Delivery',
          desc: 'End-to-end accountability from technical design to release, focusing on maintainability and predictable delivery.'
        },
        design: {
          title: 'Pragmatic Stack Mastery',
          desc: 'Hands-on fluency across Vue.js, Node.js, C#, Java, PostgreSQL, and SQL Server tailored to enterprise reliability.'
        },
        perf: {
          title: 'Ho-Ren-So & Alignment',
          desc: 'Proven collaboration in Japanese corporate engineering teams with proactive reporting and crisp documentation.'
        },
        access: {
          title: 'Automation & SQL Tuning',
          desc: 'Track record automating operational batches via PowerShell and optimizing complex SQL queries for throughput.'
        }
      }
    },
    projects: {
      badge: 'Case Studies',
      title: 'Selected Enterprise Systems',
      desc: 'Production platforms engineered for Japanese and enterprise teams. Select any system to inspect its architecture.',
      viewAll: 'GitHub Profile',
      roleLabel: 'Role',
      impactLabel: 'Focus',
      closeModal: 'Close',
      archTitle: 'System Architecture',
      clientTier: 'Client / Interface',
      serverTier: 'Service / Logic',
      dataTier: 'Data / Infrastructure',
      highlightsTitle: 'Key Engineering Contributions',
      challengeTitle: 'Technical Challenge Solved',
      filters: {
        all: 'All Systems',
        japan: 'Japan',
        enterprise: 'Enterprise',
        automation: 'Automation'
      },
      items: [
        {
          id: 'web-cloud-applications',
          category: 'japan',
          title: 'Web & Cloud Application Development',
          domain: currentRole.en.company,
          period: currentRole.en.period,
          role: currentRole.en.role,
          desc: currentRole.en.desc,
          impact: 'Full Stack Developer · Frontend and backend development.',
          stack: currentRole.en.tags,
          icon: 'globe',
        },
        {
          id: 'user-id-platform',
          category: 'japan',
          title: 'User ID & Authentication Platform Implementation',
          domain: 'Manufacturing (IAM) · Japan',
          period: '2026/05 – 2026/07',
          role: 'SE · 10-Person Team',
          desc: 'Migrated legacy LDAP Manager to an Okta-centered authentication and user ID platform with SAP SuccessFactors auto-provisioning, Active Directory / Entra ID SSO (SAML/OIDC), CrowdStrike MFA, and Taegis ManagedXDR monitoring.',
          impact: 'Owned Requirements Definition (review revisions, verification evidence, AD group push runbooks) and Basic Design (system/licensing/network specs, non-functional & ops design, issue tracking).',
          stack: ['Okta', 'Okta Workflows', 'Active Directory', 'Entra ID', 'CrowdStrike', 'Taegis ManagedXDR'],
          icon: 'shield',
          architecture: {
            client: 'Enterprise Apps (SAML / OIDC) · CrowdStrike MFA',
            server: 'Okta / Okta Workflows · SAP SuccessFactors Sync',
            data: 'Active Directory · Entra ID · Taegis ManagedXDR'
          },
          highlights: [
            'Reviewed and resolved customer comments on Requirements Definition specs, collected verification evidence, and authored/updated AD group push procedure manuals.',
            'Authored Basic Design specifications covering overview, glossary, system architecture, realized features, licensing composition, and communication topology.',
            'Designed non-functional requirements, operations/maintenance workflows (account management, SSO integration, monitoring, log operations, post-migration AD/Okta re-push tasks), and cross-phase issue lists.'
          ],
          challenge: 'Bridging specification gaps between Requirements Definition and Basic Design while aligning post-migration AD group updates with automated Okta re-push operations.'
        },
        {
          id: 'min-colla',
          category: 'japan',
          title: 'Min-Colla — Internal Collaboration System',
          domain: 'Enterprise SaaS · Japan',
          period: minCollaPeriod,
          role: 'Lead Frontend / Full Stack',
          desc: 'Internal communication and cross-team workflow platform supporting daily enterprise collaboration in Japan.',
          impact: 'Led Vue.js frontend architecture, Dockerized team environments, and code quality standards.',
          stack: ['Vue.js', 'Node.js', 'PostgreSQL', 'Docker'],
          icon: 'layers',
          architecture: {
            client: 'Vue.js Modular SPA',
            server: 'Node.js REST Services',
            data: 'PostgreSQL + Docker'
          },
          highlights: [
            'Architected reusable component patterns and state flows in Vue.js for daily internal workflows.',
            'Standardized local and staging setups with Docker to eliminate environment drift across developers.',
            'Enforced linting, review conventions, and clear separation between UI and API service layers.'
          ],
          challenge: 'Eliminated onboarding friction and UI state inconsistencies across rapidly iterating feature modules.'
        },
        {
          id: 'online-exam',
          category: 'japan',
          title: 'Online Examination Platform',
          domain: 'EdTech · Japan',
          period: '2025',
          role: 'Full Stack Developer',
          desc: 'Web-based assessment system managing candidate test sessions, strict timing controls, and automated evaluation.',
          impact: 'Engineered responsive exam workflows and Express APIs backed by transactional MySQL persistence.',
          stack: ['Vue.js', 'Node.js', 'Express', 'MySQL'],
          icon: 'shield',
          architecture: {
            client: 'Vue.js Exam Interface',
            server: 'Node.js / Express API',
            data: 'MySQL Relational DB'
          },
          highlights: [
            'Built timed examination flows with resilient answer state handling and clean navigation guards.',
            'Implemented RESTful Express endpoints for exam delivery, submission validation, and scoring.',
            'Modeled normalized MySQL schemas for questions, candidate sessions, and evaluation logs.'
          ],
          challenge: 'Ensuring reliable state synchronization and zero submission loss during concurrent test sessions.'
        },
        {
          id: 'automotive-prod',
          category: 'enterprise',
          title: 'Automotive Production & Mobile System',
          domain: 'Manufacturing · Enterprise',
          period: '2024 – 2025',
          role: 'Full Stack Developer',
          desc: 'Factory-floor production tracking system paired with dedicated Android operational terminals.',
          impact: 'Designed Xamarin.Android UIs and tuned complex SQL Server queries to accelerate reporting.',
          stack: ['C#', 'Xamarin.Android', 'SQL Server'],
          icon: 'factory',
          architecture: {
            client: 'Xamarin.Android App',
            server: 'C# .NET Services',
            data: 'SQL Server (Optimized)'
          },
          highlights: [
            'Designed touch-friendly shop-floor UI screens in Xamarin.Android for barcode and status operations.',
            'Profiled and rewrote multi-join SQL Server queries to substantially reduce report latency.',
            'Collaborated closely with operations stakeholders to match physical production line workflows.'
          ],
          challenge: 'Complex legacy SQL aggregations bottlenecked daily floor dashboards until query plans were refactored.'
        },
        {
          id: 'attendance-payroll',
          category: 'enterprise',
          title: 'Attendance & Payroll Management Suite',
          domain: 'HR & Finance · Enterprise',
          period: '2022 – 2024',
          role: 'Software Engineer',
          desc: 'Integrated workforce timekeeping, shift validation, and monthly payroll calculation platform.',
          impact: 'Built core Spring Boot business logic with PostgreSQL transactional integrity.',
          stack: ['Java', 'Spring Boot', 'JavaScript', 'PostgreSQL'],
          icon: 'wallet',
          architecture: {
            client: 'JavaScript Admin Portal',
            server: 'Java Spring Boot',
            data: 'PostgreSQL ACID Store'
          },
          highlights: [
            'Implemented attendance rules, leave deductions, and overtime calculations in Java Spring Boot.',
            'Maintained strict PostgreSQL transaction boundaries for auditable monthly payroll runs.',
            'Built interactive reporting tables and validation views in JavaScript.'
          ],
          challenge: 'Handling edge-case shift rules and retroactive attendance adjustments without breaking payroll accuracy.'
        },
        {
          id: 'identity-batch',
          category: 'automation',
          title: 'Identity Management Batch Rebuild',
          domain: 'Infrastructure · Automation',
          period: 'Enterprise Project',
          role: 'Backend & Automation',
          desc: 'Modernized scheduled identity synchronization and account lifecycle batch processing pipelines.',
          impact: 'Automated operational workflows with PowerShell and improved batch reliability.',
          stack: ['C#', '.NET', 'PowerShell', 'SQL Server'],
          icon: 'cpu',
          architecture: {
            client: 'Scheduled Job Runner',
            server: 'C# / PowerShell Pipeline',
            data: 'SQL Server Directory'
          },
          highlights: [
            'Rebuilt fragile manual provisioning steps into deterministic C# and PowerShell automation scripts.',
            'Added structured logging and failure recovery hooks for unattended nightly batch execution.',
            'Reduced manual administrative intervention during user onboarding and offboarding cycles.'
          ],
          challenge: 'Replacing error-prone legacy scripts with idempotent, observable batch execution.'
        },
        {
          id: 'recruitment-portal',
          category: 'enterprise',
          title: 'Recruitment & Corporate Web Portal',
          domain: 'Web Platform · Enterprise',
          period: 'Enterprise Project',
          role: 'Web Developer',
          desc: 'Candidate application portal and corporate web system streamlining screening and applicant tracking.',
          impact: 'Delivered responsive multi-device pages and structured database-backed search workflows.',
          stack: ['ASP.NET', 'JavaScript', 'jQuery', 'SQL Server'],
          icon: 'globe',
          architecture: {
            client: 'Responsive Web UI',
            server: 'ASP.NET MVC / Web',
            data: 'SQL Server Store'
          },
          highlights: [
            'Developed applicant intake forms, screening stage views, and filtered candidate search.',
            'Ensured responsive layout fidelity across desktop and mobile browsers.',
            'Integrated backend validation and clean SQL Server data access layers.'
          ],
          challenge: 'Providing fast multi-criteria applicant filtering while keeping form UX straightforward for HR reviewers.'
        }
      ] as SystemProject[]
    },
    skills: {
      badge: 'Capabilities',
      title: 'Interactive Tech Stack',
      skillHint: 'Select a technology to see where it was applied',
      allSkillsLabel: 'All Technologies',
      journeyBadge: 'Career',
      journeyTitle: 'Work Experience',
      categories: {
        languages: 'Languages & Frameworks',
        databases: 'Databases',
        iam: 'Identity, Security & Platforms',
        infra: 'Environment & Tooling'
      },
      experience: [
        currentRole.en,
        {
          period: '2026/05 – 2026/07',
          role: 'System Engineer (SE) · Requirements & Basic Design',
          company: 'Japan · Manufacturing (Authentication Platform · 10-Person Team)',
          summary: 'Identity platform migration from LDAP Manager to Okta.',
          desc: 'Led Requirements Definition and Basic Design for migrating LDAP Manager to an Okta-centered identity platform (SAP SuccessFactors provisioning, AD/Entra ID SSO, CrowdStrike MFA, Taegis ManagedXDR log monitoring). Delivered design specs, non-functional/operations design, verification evidence, and AD group push procedures.',
          tags: ['Okta', 'Okta Workflows', 'Active Directory', 'Entra ID', 'CrowdStrike', 'Taegis ManagedXDR', 'Windows 11']
        },
        {
          period: minCollaPeriod,
          role: 'Full Stack Developer',
          company: 'Japan · Min-Colla (Internal Collaboration System)',
          summary: 'Frontend leadership and Docker setup.',
          desc: 'Led frontend development with Vue.js, Node.js, and PostgreSQL. Standardized Docker-based environments and elevated codebase quality.',
          tags: ['Vue.js', 'Node.js', 'PostgreSQL', 'Docker']
        },
        {
          period: '2025/04 – 2025/06',
          role: 'Full Stack Developer',
          company: 'Japan · Online Examination System',
          summary: 'Web-based exam development.',
          desc: 'Developed a web-based examination system using Vue.js, Node.js, Express, and MySQL with a focus on reliability.',
          tags: ['Vue.js', 'Node.js', 'Express', 'MySQL']
        },
        {
          period: '2024/03 – 2025/02',
          role: 'Full Stack Developer',
          company: 'Myanmar · Production System',
          summary: 'Android UI and SQL performance tuning.',
          desc: 'Designed and built Android client UIs with Xamarin.Android (C#) and optimized SQL Server queries for manufacturing workflows.',
          tags: ['C#', 'Xamarin.Android', 'SQL Server']
        },
        {
          period: '2022/04 – 2024/02',
          role: 'Programmer',
          company: 'Myanmar · Attendance & Payroll Systems',
          summary: 'HR and payroll application development.',
          desc: 'Built enterprise HR management systems using Java Spring Boot, JavaScript, and PostgreSQL.',
          tags: ['Java', 'Spring Boot', 'JavaScript', 'PostgreSQL']
        }
      ]
    },
    contact: {
      badge: 'Contact',
      title: "Let's discuss your next engineering initiative.",
      desc: 'Open to full-time software engineering roles in Tokyo and select technical collaborations.',
      emailLabel: 'Email',
      locationLabel: 'Location',
      copyHint: 'Copy',
      form: {
        name: 'Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        submit: 'Send Message',
        sending: 'Sending...',
        success: "Message sent. Thank you—I'll respond shortly."
      }
    },
    palette: {
      placeholder: 'Search sections, systems, or actions...',
      empty: 'No matching commands found.',
      navigate: 'Navigate',
      systems: 'Inspect System Architecture',
      actions: 'Quick Actions',
      toggleTheme: 'Toggle Light / Dark Theme',
      toggleLang: 'Switch Language (EN / JP)',
      copyEmail: 'Copy Email Address',
      downloadCv: 'Download CV (PDF)',
      openAi: 'Open Portfolio Assistant',
      shortcutHint: 'ESC to close · ↑↓ to select · ↵ to run'
    },
    chat: {
      title: 'Portfolio Assistant',
      close: 'Close Portfolio Assistant',
      status: 'Online',
      placeholder: 'Ask about experience, stack, or systems...',
      initial: "Hello! I'm Thant Zin Lin's portfolio assistant. Ask me about his experience, enterprise systems, or the apps he has built.",
      questions: {
        overview: 'Tell me about yourself',
        current: 'What do you do now?',
        app: 'What apps have you built?',
        strengths: 'What are your key strengths?',
        contact: 'How can I contact you?'
      },
      systemInstruction: 'You are Thant Zin Lin’s portfolio assistant. Answer briefly and naturally in English.',
      fallbackResponses: {
        overview:
          'Thant Zin Lin is a Tokyo-based full-stack engineer with 5 years of experience, including work on enterprise systems in Japan. He’s currently a Full Stack Developer at a Tokyo software company. He also created Kanji Flashcard. See /products',
        current:
          'Thant is a Full Stack Developer at a Tokyo software company. He builds web and cloud applications. The company works in cloud communications, information security and real-time systems including WebRTC.',
        okta:
          'After Min-Colla, Thant worked as a systems engineer on a 10-person Okta migration for a manufacturer in Japan (May–July 2026). He handled requirements definition and basic design, including review feedback, verification evidence and Active Directory group push procedures.',
        app:
          'Thant built Kanji Flashcard: JLPT N5–N1 in Flutter. It covers 2,211 kanji with Burmese and English meanings, on’yomi and kun’yomi readings, stroke-order animations and finger tracing. Learners can quiz themselves, practice weak kanji, use spaced repetition and track daily streaks. It’s in closed testing ahead of a free Google Play release. See /products',
        projects:
          'Thant now builds web and cloud applications in Tokyo. He previously handled requirements definition and basic design for an Okta migration after leading frontend work on Min-Colla. His other projects cover online exams, manufacturing, payroll, identity automation and recruitment systems.',
        skills:
          'Thant’s core stack is Vue.js, TypeScript, JavaScript, Node.js with Express, C# with ASP.NET, and Java with Spring Boot. He uses PostgreSQL, SQL Server, MySQL and Docker. His work also includes Xamarin.Android, PowerShell automation and identity systems with Okta, Active Directory and Entra ID.',
        experience:
          `Thant has 5+ years of experience in Japan and Myanmar. He led frontend development for Min-Colla (${minCollaPeriod}), then handled requirements definition and basic design for an Okta identity platform. He now builds web and cloud applications as a Full Stack Developer at a Tokyo software company.`,
        strengths:
          'Thant takes work from technical design through release, tunes SQL queries and automates operational tasks with PowerShell. He uses Ho-Ren-So to keep teammates informed and raise issues early.',
        contact:
          'You can reach Thant Zin Lin at contact@thantzinlin.com or through the contact form on this page.',
        default:
          'Ask me about Thant’s current role, past projects, skills, Kanji Flashcard or how to contact him.'
      }
    },
    footer: {
      rights: '© 2026 Thant Zin Lin. All rights reserved.'
    }
  },
  jp: {
    details: '詳細',
    nav: {
      home: 'ホーム',
      about: 'プロフィール',
      projects: '開発実績',
      products: 'プロダクト',
      skills: '経歴・技術',
      contact: 'お問い合わせ'
    },
    hero: {
      badge: '新しい機会を募集中',
      role: 'フルスタック ソフトウェアエンジニア',
      title1: 'タン・ジン・リン',
      desc: '東京を拠点に、実務経験5年。Vue.js、Node.js、C#、Javaを用いて、堅牢な業務システムやWebアプリケーションの設計・開発を一貫して手掛けています。',
      ctaPrimary: '開発実績を見る',
      ctaSecondary: '職務経歴書 (CV)',
      copyEmail: 'メールをコピー',
      emailCopied: 'メールアドレスをコピーしました',
      location: '東京 · JST',
      metrics: [
        { value: '5年以上', label: '実務開発経験' },
        { value: '7+', label: '業務システム構築' },
        { value: '日 / 英', label: 'バイリンガル対応' }
      ]
    },
    about: {
      badge: 'プロフィール',
      title: '正確性と堅牢性を重視したシステム開発。',
      desc: '日本およびミャンマーにて約5年間、Okta認証・ユーザーID管理基盤（要件定義・基本設計）、社内コラボレーションツール、オンライン試験システム、生産管理システム、勤怠・給与管理システムなど多様な業務開発に従事してきました。クリーンな設計、SQLの最適化、報連相に基づく円滑なチーム協働を強みとしています。',
      stats: {
        expLabel: '実務経験',
        expValue: '5年',
        eduLabel: '学位',
        eduValue: '情報工学学士',
        locLabel: '拠点',
        locValue: '東京・日本'
      },
      features: {
        code: {
          title: '責任感と完遂力',
          desc: '要件把握からリリースまで主体的に責任を持ち、保守性と品質、納期の遵守を徹底します。'
        },
        design: {
          title: '技術への適応力',
          desc: 'Vue.js、Node.js、C#、Java、PostgreSQL、SQL Serverなど、現場要件に最適な技術を迅速に習得・活用します。'
        },
        perf: {
          title: '報連相とチーム協働',
          desc: '日本企業での実務を通じて培った報告・連絡・相談を徹底し、認識齟齬のない開発推進を行います。'
        },
        access: {
          title: '自動化・最適化',
          desc: 'PowerShellを用いた運用バッチの自動化や、複雑なSQLクエリのチューニングによる処理改善の実績があります。'
        }
      }
    },
    projects: {
      badge: '開発実績',
      title: '主な担当システム',
      desc: '企業向け業務システム、教育・製造・人事領域での実務開発実績です。カードをクリックするとアーキテクチャ詳細を確認できます。',
      viewAll: 'GitHubを見る',
      roleLabel: '担当',
      impactLabel: '主な取り組み',
      closeModal: '閉じる',
      archTitle: 'システム構成',
      clientTier: 'クライアント / UI',
      serverTier: 'サービス / ロジック',
      dataTier: 'データ / インフラ',
      highlightsTitle: '主な開発・貢献内容',
      challengeTitle: '解決した技術課題',
      filters: {
        all: 'すべて',
        japan: '日本実績',
        enterprise: '業務基盤',
        automation: '自動化'
      },
      items: [
        {
          id: 'web-cloud-applications',
          category: 'japan',
          title: 'Web・クラウドアプリケーション開発',
          domain: currentRole.jp.company,
          period: currentRole.jp.period,
          role: currentRole.jp.role,
          desc: currentRole.jp.desc,
          impact: 'フルスタック開発エンジニアとしてフロントエンドとバックエンドを担当。',
          stack: currentRole.jp.tags,
          icon: 'globe',
        },
        {
          id: 'user-id-platform',
          category: 'japan',
          title: 'ユーザーID管理基盤導入プロジェクト',
          domain: '製造業（認証基盤）· 日本',
          period: '2026/05 – 2026/07',
          role: 'SE · 10名体制',
          desc: '従来のLDAP Managerを廃止し、Oktaを中心とした次期認証・ユーザーID管理基盤へ移行。SAP SuccessFactors連携の自動IDプロビジョニング、Active Directory / Entra ID・業務アプリSSO（SAML/OIDC）、CrowdStrike MFA、Taegis ManagedXDR監視基盤を構築。',
          impact: '要件定義（レビュー対応・検証エビデンス取得・ADグループプッシュ手順書）および基本設計（構成/ライセンス/通信設計・非機能/運用保守設計・課題管理）を担当。',
          stack: ['Okta', 'Okta Workflows', 'Active Directory', 'Entra ID', 'CrowdStrike', 'Taegis ManagedXDR'],
          icon: 'shield',
          architecture: {
            client: '業務アプリ SSO (SAML / OIDC) · CrowdStrike MFA',
            server: 'Okta / Okta Workflows · SAP SuccessFactors連携',
            data: 'Active Directory · Entra ID · Taegis ManagedXDR'
          },
          highlights: [
            '要件定義書に対する顧客レビューコメントの確認・修正対応、検証エビデンス取得、ADグループプッシュ手順書の作成・更新を実施。',
            '基本設計書（はじめに、用語集、システム全体概要、実現機能、ライセンス構成、通信構成）および非機能要件・運用保守設計（アカウント管理、SSO連携、監視設計、ログ運用設計）を作成。',
            '移行後の運用保守タスク（ADグループ名変更に伴うOkta側再プッシュ運用等）を整理し、要件定義と基本設計間の不足事項を洗い出して検討課題一覧を作成・管理。'
          ],
          challenge: '要件定義と基本設計間の不足事項や認識差異を解消し、AD・Okta・人事連携・監視運用を統合した運用保守設計を策定。'
        },
        {
          id: 'min-colla',
          category: 'japan',
          title: 'みんコラ（社内コラボレーションシステム）',
          domain: '社内業務SaaS · 日本',
          period: minCollaPeriod,
          role: 'フロントエンド主導 / フルスタック',
          desc: '部門間の情報共有や業務連携を支える社内コラボレーションWebプラットフォーム。',
          impact: 'Vue.jsによるUI設計・実装、Docker開発環境の整備、コード品質の標準化をリード。',
          stack: ['Vue.js', 'Node.js', 'PostgreSQL', 'Docker'],
          icon: 'layers',
          architecture: {
            client: 'Vue.js モジュラーSPA',
            server: 'Node.js REST API',
            data: 'PostgreSQL + Docker'
          },
          highlights: [
            '日常業務に直結する再利用可能なVue.jsコンポーネント設計と状態管理を構築。',
            'Dockerによる開発環境標準化を推進し、メンバー間の環境差異を解消。',
            'UI層とAPI通信層の責務分離およびコードレビュー品質基準を整備。'
          ],
          challenge: '機能追加が続く中でもUI状態の整合性とチーム開発の立ち上げ速度を両立。'
        },
        {
          id: 'online-exam',
          category: 'japan',
          title: 'オンライン試験システム',
          domain: '教育システム · 日本',
          period: '2025',
          role: 'フルスタック開発',
          desc: '受験者のセッション管理、制限時間制御、自動採点機能を備えたWeb試験システム。',
          impact: '安定したAPI設計と直感的な受験UIを構築し、高い信頼性を実現。',
          stack: ['Vue.js', 'Node.js', 'Express', 'MySQL'],
          icon: 'shield',
          architecture: {
            client: 'Vue.js 受験画面',
            server: 'Node.js / Express API',
            data: 'MySQL リレーショナルDB'
          },
          highlights: [
            '制限時間管理と回答保持を備えた堅牢な試験進行UIをVue.jsで実装。',
            'Expressによる試験配信・回答検証・自動採点REST APIを構築。',
            '問題マスタ・受験ログを整合性高く管理するMySQLスキーマを設計。'
          ],
          challenge: '同時受験環境における回答状態の同期とデータ欠損ゼロの担保。'
        },
        {
          id: 'automotive-prod',
          category: 'enterprise',
          title: '自動車生産管理・モバイル連携システム',
          domain: '製造業 · 業務システム',
          period: '2024 – 2025',
          role: 'フルスタック開発',
          desc: '製造現場の工程管理および専用Android端末向けアプリケーションの開発・保守。',
          impact: 'Xamarin.AndroidのUI実装とSQL Serverクエリ最適化による集計高速化を実施。',
          stack: ['C#', 'Xamarin.Android', 'SQL Server'],
          icon: 'factory',
          architecture: {
            client: 'Xamarin.Android 端末',
            server: 'C# .NET サービス',
            data: 'SQL Server (高速化)'
          },
          highlights: [
            '工場現場での操作性を重視したXamarin.Android端末UIを設計・実装。',
            '複雑な結合クエリを分析・リファクタリングし、集計レポートの表示速度を改善。',
            '現場担当者と密に連携し、実ラインの運用に即した画面フローを実現。'
          ],
          challenge: '大規模テーブル結合による集計遅延を実行計画の見直しにより解消。'
        },
        {
          id: 'attendance-payroll',
          category: 'enterprise',
          title: '勤怠・給与管理システム',
          domain: '人事・労務 · 業務システム',
          period: '2022 – 2024',
          role: 'ソフトウェアエンジニア',
          desc: '出退勤記録、シフト整合性チェック、月次給与計算を一元管理する業務基盤。',
          impact: 'Spring Bootによる業務ロジック実装とPostgreSQLの整合性設計を担当。',
          stack: ['Java', 'Spring Boot', 'JavaScript', 'PostgreSQL'],
          icon: 'wallet',
          architecture: {
            client: 'JavaScript 管理画面',
            server: 'Java Spring Boot',
            data: 'PostgreSQL トランザクションDB'
          },
          highlights: [
            '勤怠ルール、休暇控除、残業計算ロジックをJava Spring Bootで実装。',
            '月次給与確定処理におけるPostgreSQLのトランザクション整合性を確保。',
            '管理者向けの集計表示および入力検証UIをJavaScriptで構築。'
          ],
          challenge: '複雑なシフト例外や遡及修正が発生しても給与計算の正確性を維持。'
        },
        {
          id: 'identity-batch',
          category: 'automation',
          title: 'ID管理システム バッチ再構築',
          domain: '基盤システム · 自動化',
          period: '業務プロジェクト',
          role: 'バックエンド / 自動化',
          desc: 'アカウント連携および権限同期を行う夜間バッチ処理基盤の刷新。',
          impact: 'PowerShellを用いた運用自動化と障害検知・保守性の向上を達成。',
          stack: ['C#', '.NET', 'PowerShell', 'SQL Server'],
          icon: 'cpu',
          architecture: {
            client: '定期実行スケジューラ',
            server: 'C# / PowerShell パイプライン',
            data: 'SQL Server 連携基盤'
          },
          highlights: [
            '属人化していた手動プロビジョニング手順をC#とPowerShellで完全自動化。',
            '夜間バッチ向けの構造化ログ出力とリトライ・異常検知フックを実装。',
            '入退社サイクルに伴う運用負荷とヒューマンエラーを大幅に削減。'
          ],
          challenge: '既存スクリプトの冪等性不足を解消し、安全に再実行可能なバッチ基盤へ刷新。'
        },
        {
          id: 'recruitment-portal',
          category: 'enterprise',
          title: '採用管理・Webポータル開発',
          domain: 'Web基盤 · 業務システム',
          period: '業務プロジェクト',
          role: 'Webデベロッパー',
          desc: '応募者情報の管理および選考進捗を効率化する採用ポータル・Webサイト構築。',
          impact: 'マルチデバイス対応UIとデータベース連携検索機能を実装。',
          stack: ['ASP.NET', 'JavaScript', 'jQuery', 'SQL Server'],
          icon: 'globe',
          architecture: {
            client: 'レスポンシブ Web UI',
            server: 'ASP.NET MVC / Web',
            data: 'SQL Server DB'
          },
          highlights: [
            '応募フォーム、選考ステータス管理画面、条件付き候補者検索を実装。',
            'PC・スマートフォン双方で崩れないレスポンシブ画面を構築。',
            'サーバーサイド入力検証とSQL Serverデータアクセス層を整備。'
          ],
          challenge: '複数条件での候補者検索の高速化と採用担当者が迷わない画面構成の両立。'
        }
      ] as SystemProject[]
    },
    skills: {
      badge: '技術スタック',
      title: '対話型スキルマップ',
      skillHint: '技術をクリックすると関連する実務経験がハイライトされます',
      allSkillsLabel: 'すべて表示',
      journeyBadge: '職務経歴',
      journeyTitle: 'キャリアタイムライン',
      categories: {
        languages: '言語・フレームワーク',
        databases: 'データベース',
        iam: 'ID管理・セキュリティ基盤',
        infra: '開発環境・ツール'
      },
      experience: [
        currentRole.jp,
        {
          period: '2026/05 – 2026/07',
          role: 'SE（要件定義・基本設計）',
          company: '日本 · 製造業（認証基盤システム · 10名体制）',
          summary: 'LDAP ManagerからOktaへの移行設計。',
          desc: 'LDAP ManagerからOkta中心の次期認証・ユーザーID管理基盤への移行プロジェクトにて、要件定義（顧客レビュー対応・検証エビデンス取得・ADグループプッシュ手順書作成）および基本設計（システム/ライセンス/通信構成、非機能/運用保守・監視・ログ運用設計、検討課題一覧管理）を担当。',
          tags: ['Okta', 'Okta Workflows', 'Active Directory', 'Entra ID', 'CrowdStrike', 'Taegis ManagedXDR', 'Windows 11']
        },
        {
          period: minCollaPeriod,
          role: 'フルスタック開発エンジニア',
          company: '日本 · みんコラ（社内コラボレーションシステム）',
          summary: 'フロントエンド開発の主導とDocker環境の構築。',
          desc: 'Vue.js、Node.js、PostgreSQLを用いたフロントエンド開発を主導しました。Docker環境の構築と品質改善を推進。',
          tags: ['Vue.js', 'Node.js', 'PostgreSQL', 'Docker']
        },
        {
          period: '2025/04 – 2025/06',
          role: 'フルスタック開発エンジニア',
          company: '日本 · オンライン試験システム',
          summary: 'Web試験システムの設計・開発。',
          desc: 'Vue.js、Node.js、Express、MySQLを用いたWeb試験システムの設計・開発を担当。',
          tags: ['Vue.js', 'Node.js', 'Express', 'MySQL']
        },
        {
          period: '2024/03 – 2025/02',
          role: 'フルスタック開発エンジニア',
          company: 'ミャンマー · 生産管理システム',
          summary: 'AndroidのUI開発とSQLの最適化。',
          desc: 'Xamarin.Android (C#) によるAndroidアプリのUI開発およびSQL Serverクエリの最適化を実施。',
          tags: ['C#', 'Xamarin.Android', 'SQL Server']
        },
        {
          period: '2022/04 – 2024/02',
          role: 'プログラマー',
          company: 'ミャンマー · 勤怠・給与管理システム',
          summary: '人事・労務管理システムの開発。',
          desc: 'Java Spring Boot、JavaScript、PostgreSQLを用いた人事・労務管理システムを構築。',
          tags: ['Java', 'Spring Boot', 'JavaScript', 'PostgreSQL']
        }
      ]
    },
    contact: {
      badge: 'お問い合わせ',
      title: '開発のご相談・採用に関するご連絡',
      desc: '東京での正社員ポジションや技術的なご相談など、お気軽にご連絡ください。',
      emailLabel: 'メール',
      locationLabel: '拠点',
      copyHint: 'コピー',
      form: {
        name: 'お名前',
        email: 'メールアドレス',
        subject: '件名',
        message: 'メッセージ',
        submit: '送信する',
        sending: '送信中...',
        success: '送信が完了しました。折り返しご連絡いたします。'
      }
    },
    palette: {
      placeholder: 'セクション、開発実績、アクションを検索...',
      empty: '該当する項目が見つかりません。',
      navigate: 'セクション移動',
      systems: 'システム構成を見る',
      actions: 'クイックアクション',
      toggleTheme: 'ライト / ダークモード切替',
      toggleLang: '言語切替 (EN / JP)',
      copyEmail: 'メールアドレスをコピー',
      downloadCv: '職務経歴書 (PDF) ダウンロード',
      openAi: 'ポートフォリオアシスタントを開く',
      shortcutHint: 'ESC 閉じる · ↑↓ 選択 · ↵ 実行'
    },
    chat: {
      title: 'ポートフォリオアシスタント',
      close: 'ポートフォリオアシスタントを閉じる',
      status: 'オンライン',
      placeholder: '経歴や開発実績について質問...',
      initial: 'こんにちは！タン・ジン・リンのポートフォリオアシスタントです。彼の経歴や、これまでに手がけた業務システム、開発したアプリについてお気軽にお尋ねください。',
      questions: {
        overview: '自己紹介をお願いします',
        current: '現在の仕事は？',
        app: 'どんなアプリを作りましたか？',
        strengths: 'あなたの強みは何ですか？',
        contact: '連絡方法を教えてください'
      },
      systemInstruction: 'あなたはタン・ジン・リンのポートフォリオアシスタントです。自然な日本語で簡潔に回答してください。',
      fallbackResponses: {
        overview:
          'タン・ジン・リンは東京を拠点とするフルスタックエンジニアです。日本での業務システム開発を含め、5年の実務経験があります。現在は東京のソフトウェア企業でフルスタック開発を担当しています。漢字学習アプリ「Kanji Flashcard」も開発しました。詳細は /products',
        current:
          '現在は東京のソフトウェア企業で、フルスタック開発エンジニアとしてWeb・クラウドアプリケーションを開発しています。勤務先はクラウド通信、情報セキュリティ、WebRTCを含むリアルタイム通信システムを手がけています。',
        okta:
          'みんコラの後、2026年5月〜7月に日本の製造業向けOkta認証基盤移行プロジェクト（10名体制）にSEとして参加しました。要件定義と基本設計を担当し、顧客レビューへの対応、検証エビデンスの取得、ADグループプッシュ手順書の作成を行いました。',
        app:
          'Flutter製の「Kanji Flashcard: JLPT N5–N1」では、漢字2,211字の英語・ミャンマー語の意味と音読み・訓読みを学べます。書き順アニメーション、指でのなぞり書き、クイズ、苦手な漢字の練習、間隔反復、連続学習日数の記録に対応。現在はクローズドテスト中で、Google Playで無料公開予定です。詳細は /products',
        projects:
          '現在は東京でWeb・クラウドアプリケーションを開発しています。直前はOkta認証基盤移行の要件定義・基本設計を担当し、その前は「みんコラ」のフロントエンド開発を主導しました。オンライン試験、生産管理、勤怠・給与管理、ID管理バッチ、採用管理の開発経験もあります。',
        skills:
          '主な技術はVue.js、TypeScript、JavaScript、Node.js・Express、C#・ASP.NET、Java・Spring Bootです。PostgreSQL、SQL Server、MySQL、Dockerも使用しています。Xamarin.Androidでの開発、PowerShellによる自動化、Okta・Active Directory・Entra IDを使った認証基盤の設計も経験しています。',
        experience:
          `日本とミャンマーで5年以上の実務経験があります。「みんコラ」（${minCollaPeriod}）のフロントエンド開発を主導した後、Okta認証基盤の要件定義・基本設計を担当しました。現在は東京のソフトウェア企業でフルスタック開発エンジニアとしてWeb・クラウドアプリケーションを開発しています。`,
        contact:
          'contact@thantzinlin.com またはページ下部のお問い合わせフォームよりご連絡いただけます。',
        strengths:
          '強みは、設計からリリースまでの完遂力、日本企業での報連相コミュニケーション、SQLクエリ最適化、PowerShellによる業務自動化です。',
        default:
          '現在の仕事、開発実績、技術スタック、Kanji Flashcard、連絡方法についてご案内できます。'
      }
    },
    footer: {
      rights: '© 2026 Thant Zin Lin. All rights reserved.'
    }
  }
};

export function useLanguage() {
  const lang = ref<Language>('en');

  const setLanguage = (newLang: Language) => {
    lang.value = newLang;
    localStorage.setItem('lang', newLang);
  };

  const toggleLanguage = () => {
    setLanguage(lang.value === 'en' ? 'jp' : 'en');
  };

  onMounted(() => {
    const savedLang = localStorage.getItem('lang') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'jp')) {
      lang.value = savedLang;
    }
  });

  return {
    lang,
    t: (path: string) => {
      const keys = path.split('.');
      let current: any = translations[lang.value];
      for (const key of keys) {
        if (current?.[key] === undefined) return path;
        current = current[key];
      }
      return current;
    },
    toggleLanguage
  };
}
