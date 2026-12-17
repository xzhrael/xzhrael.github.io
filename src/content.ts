export type Language = "en" | "ja";

export const profile = {
  email: "bagus.surya1712@gmail.com",
  github: "https://github.com/xzhrael",
  linkedIn: "https://www.linkedin.com/in/bagussuryamahendra/",
};

export const featuredProject = {
  name: "Ravenfiles",
  path: "work/ravenfiles/",
  repository: "https://github.com/xzhrael/ravenfiles",
  live: "https://xzhrael.github.io/ravenfiles/",
  stack: "JavaScript · Web Workers · WebAssembly",
  image: "ravenfiles-mobile.webp",
  imageHeight: 1360,
};

export const pastifixProject = {
  name: "PastiFIX",
  path: "work/pastifix/",
  repository: "https://github.com/xzhrael/PastiFIX",
  stack: "Laravel · JavaScript",
  image: "pastifix-mobile.webp",
  imageHeight: 1440,
};

export const content = {
  en: {
    about: "About",
    aboutText:
      "I’m a recent Information Technology graduate from Universitas Dian Nuswantoro (UDINUS), with hands-on experience building responsive web interfaces. I’m looking for a junior software engineering role where I can keep working on the frontend and learn more about the systems behind it.",
    back: "Back to selected work",
    caseDescription:
      "How Ravenfiles makes file editing and conversion available in the browser, with processing on the device.",
    contact: "Contact",
    contactHeading: "Have a role in mind?",
    contactNote:
      "I’m looking for a junior software engineering role. If my work fits your team, send me an email.",
    backToTop: "Back to top",
    talk: "Talk to Bagus",
    menu: "Menu",
    heroHeadline: [
      "I build for the small screen.",
      "And everything wider, too.",
    ],
    statement: [
      ["A", "smaller", "screen", "changes"],
      ["what", "needs", "to come", "first."],
    ],
    approach: "What I work on",
    diagram: "Ravenfiles tool flow",
    diagramSteps: [
      "Choose a tool",
      "Select a local file",
      "Download the result",
    ],
    focus: [
      {
        title: "Responsive interfaces",
        text: "Ravenfiles brings common file tools to the top of the page, with categories and search for the rest of the catalog.",
      },
      {
        title: "Frontend components",
        text: "At Gamelab Indonesia, I built React interfaces and worked on the UI components that make up those screens.",
      },
      {
        title: "API integration",
        text: "I’ve worked on connecting web interfaces to APIs and on frontend features for internal web applications.",
      },
    ],
    moreWork: "More projects",
    repository: (project: string) => `${project} on GitHub`,
    projectPreview: "Project preview",
    openProject: (project: string) => `Open ${project}`,
    desktopView: "Desktop view",
    mobileView: "Mobile view",
    desktopTab: "Desktop",
    mobileTab: "Mobile",
    raven: {
      ravenlink:
        "A bio-link builder with drag-and-drop blocks, live theme previews, and link analytics.",
      ravencard:
        "A mobile-first Japanese study app with flashcards, quizzes, pronunciation, and offline access.",
    },
    projects: [
      {
        title: "Lilly Robes",
        stack: "Laravel · JavaScript",
        text: "Responsive pages for browsing and customizing wedding apparel and makeup services.",
      },
      {
        title: "Pharmora",
        stack: "React · Tailwind CSS",
        text: "Responsive listing and detail pages for an online medicine-ordering project.",
      },
    ],
    heroDescription:
      "I’m Bagus, a recent Information Technology graduate in Indonesia. I build responsive web interfaces and care about how they work on a phone.",
    homeDescription:
      "Bagus Surya Mahendra, junior software engineer portfolio. Explore selected frontend work, experience, and contact links.",
    language: "Language",
    location: "Central Java, Indonesia",
    navLabel: "Main navigation",
    photoAlt: "Portrait of Bagus Surya Mahendra",
    photoCaption: "Bagus Surya Mahendra",
    pastifix: {
      caseDescription:
        "My work on the mobile interface of PastiFIX, a construction and repair services marketplace project.",
      projectDescription:
        "A web marketplace project for construction and repair services. I built mobile layouts for service information and booking.",
      projectImageAlt: "PastiFIX homepage on a phone",
      projectImageCaption: "PastiFIX homepage · Mobile viewport",
      projectRole: "Mobile frontend",
      readCase: "Read the PastiFIX case study",
      source: "View PastiFIX on GitHub",
      sections: [
        {
          heading: "What the site does",
          text: "The landing page introduces available construction and repair services and points visitors toward booking.",
        },
        {
          heading: "My contribution",
          text: "I built responsive frontend layouts to help visitors scan service information and find the booking action on a small screen.",
        },
      ],
    },
    projectDescription:
      "A browser-based toolkit for PDFs, images, audio, video, and archives. The interface helps people find a tool, configure it, and download the result. File processing stays on the device.",
    projectImageAlt:
      "Ravenfiles mobile homepage showing common file tasks and the tool catalog",
    projectImageCaption: "Ravenfiles tool catalog · Mobile viewport",
    projectRole: "Browser-based file toolkit",
    readCase: "Read the Ravenfiles case study",
    role: "Junior Software Engineer",
    sections: [
      {
        heading: "Getting to the right tool",
        text: "File tools are grouped by format, with common tasks called out on the homepage. Separate entries for specific conversions make it clear which input and output formats each tool handles.",
      },
      {
        heading: "Processing files on the device",
        text: "Ravenfiles runs as a static site. It uses browser APIs, Web Workers, and WebAssembly for file processing. It has no upload endpoint, and optional model downloads do not include the selected file.",
      },
      {
        heading: "Keeping the workflow clear",
        text: "Each tool presents its own options before processing and lets the user download the output afterward. Tools that need a model download it when first used so other tasks can open without it.",
      },
    ],
    skip: "Skip to content",
    source: "View Ravenfiles on GitHub",
    work: "Selected work",
    experience: [
      {
        date: "Oct–Nov 2024",
        employer: "Dinas Kesehatan Kota Semarang",
        role: "Frontend Web Developer Intern",
      },
      {
        date: "Feb–Jul 2024",
        employer: "Gamelab Indonesia",
        role: "Frontend Web Developer",
      },
      {
        date: "2021–2025",
        employer: "Universitas Dian Nuswantoro",
        role: "BSc in Information Technology",
      },
    ],
  },
  ja: {
    about: "プロフィール",
    aboutText:
      "ディアン・ヌスワントロ大学（UDINUS）で情報技術を学び、画面サイズに対応したウェブUIの実装を経験しました。フロントエンドの経験を活かしながら、その裏側の仕組みも学べるジュニアソフトウェアエンジニアの仕事を探しています。",
    back: "制作実績に戻る",
    caseDescription:
      "Ravenfilesは、ファイルの編集や変換をブラウザで行うツールです。処理は利用者の端末内で行います。",
    contact: "お問い合わせ",
    contactHeading: "採用についてのお問い合わせ",
    contactNote:
      "ジュニアソフトウェアエンジニアの仕事を探しています。制作実績にご関心を持っていただけましたら、メールでご連絡ください。",
    backToTop: "ページの先頭に戻る",
    talk: "バグスに連絡",
    menu: "メニュー",
    heroHeadline: ["小さな画面から考える。", "広い画面でも使いやすく。"],
    statement: [
      ["画面が", "小さくなると、"],
      ["先に", "伝えるべき", "ことも", "変わる。"],
    ],
    approach: "取り組んでいること",
    diagram: "Ravenfilesの操作の流れ",
    diagramSteps: [
      "ツールを選ぶ",
      "端末内のファイルを選ぶ",
      "結果をダウンロードする",
    ],
    focus: [
      {
        title: "レスポンシブUI",
        text: "Ravenfilesでは、よく使うツールをページ上部に配置し、ほかのツールもカテゴリや検索から見つけられるようにしています。",
      },
      {
        title: "フロントエンドのコンポーネント",
        text: "Gamelab Indonesiaでは、Reactで画面を実装し、画面を構成するUIコンポーネントの開発に携わりました。",
      },
      {
        title: "API連携",
        text: "ウェブUIとAPIの連携や、社内ウェブアプリのフロントエンド機能の実装を経験しました。",
      },
    ],
    moreWork: "その他の制作実績",
    repository: (project: string) => `GitHubで${project}を見る`,
    projectPreview: "画面プレビュー",
    openProject: (project: string) => `${project}を開く`,
    desktopView: "デスクトップ表示",
    mobileView: "モバイル表示",
    desktopTab: "デスクトップ",
    mobileTab: "モバイル",
    raven: {
      ravenlink:
        "ドラッグ＆ドロップで項目を並べ替え、テーマのプレビューやクリックの集計ができるプロフィールリンク作成ツール。",
      ravencard:
        "フラッシュカード、クイズ、読み上げを使えるスマートフォン向けの日本語学習アプリ。オフラインにも対応しています。",
    },
    projects: [
      {
        title: "Lilly Robes",
        stack: "Laravel · JavaScript",
        text: "ウェディング衣装やメイクサービスの閲覧・カスタマイズに使うレスポンシブな画面を制作しました。",
      },
      {
        title: "Pharmora",
        stack: "React · Tailwind CSS",
        text: "医薬品をオンラインで注文するプロジェクトで、商品一覧と詳細のレスポンシブな画面を制作しました。",
      },
    ],
    heroDescription:
      "インドネシア出身のバグスです。大学で情報技術を学び、スマートフォンでも使いやすいウェブUIを実装しています。",
    homeDescription:
      "バグス・スルヤ・マヘンドラのポートフォリオ。フロントエンドの制作実績、経歴、連絡先を掲載しています。",
    language: "言語",
    location: "インドネシア・中部ジャワ州",
    navLabel: "メインナビゲーション",
    photoAlt: "バグス・スルヤ・マヘンドラのプロフィール写真",
    photoCaption: "バグス・スルヤ・マヘンドラ",
    pastifix: {
      caseDescription:
        "建設・修理サービスのマッチングサイト「PastiFIX」で担当したモバイル向けUIを紹介します。",
      projectDescription:
        "建設・修理サービスのマッチングサイトです。サービス紹介と予約への案内を表示するモバイル向けレイアウトを担当しました。",
      projectImageAlt: "スマートフォンで表示したPastiFIXのトップページ",
      projectImageCaption: "PastiFIXのトップページ・モバイル表示",
      projectRole: "モバイル向けフロントエンド",
      readCase: "PastiFIXの制作詳細を読む",
      source: "GitHubでPastiFIXを見る",
      sections: [
        {
          heading: "サイトの概要",
          text: "トップページでは建設や修理のサービスを紹介し、予約へ案内します。",
        },
        {
          heading: "担当したこと",
          text: "小さな画面でもサービス情報と予約への案内を見つけやすいよう、レスポンシブなレイアウトを実装しました。",
        },
      ],
    },
    projectDescription:
      "PDF、画像、音声、動画、アーカイブを扱うブラウザ用ツールです。ツールの選択から設定、ダウンロードまで進められ、ファイルの処理は端末内で行います。",
    projectImageAlt: "よく使う操作とツール一覧が並んだRavenfilesのモバイル画面",
    projectImageCaption: "Ravenfilesのツール一覧・モバイル表示",
    projectRole: "ブラウザで使えるファイルツール",
    readCase: "Ravenfilesの制作詳細を読む",
    role: "ジュニアソフトウェアエンジニア",
    sections: [
      {
        heading: "目的のツールを見つける",
        text: "ツールはファイルの形式ごとに分類し、よく使う操作をトップページにまとめました。変換の種類ごとに項目を分け、対応する入力形式と出力形式が分かるようにしています。",
      },
      {
        heading: "端末内でのファイル処理",
        text: "静的サイトとして公開し、ブラウザAPI、Web Workers、WebAssemblyを使って端末内でファイルを処理します。アップロード先はなく、必要なモデルのダウンロードにも選択したファイルは含まれません。",
      },
      {
        heading: "操作の流れを分かりやすくする",
        text: "各ツールで処理前に設定を選び、完了後に結果をダウンロードできます。モデルが必要な機能は初回利用時に取得するため、ほかの操作ではモデルの読み込みが不要です。",
      },
    ],
    skip: "本文へ移動",
    source: "GitHubでRavenfilesを見る",
    work: "制作実績",
    experience: [
      {
        date: "2024年10月〜11月",
        employer: "スマラン市保健局",
        role: "フロントエンド開発インターン",
      },
      {
        date: "2024年2月〜7月",
        employer: "Gamelab Indonesia",
        role: "フロントエンド開発",
      },
      {
        date: "2021年〜2025年",
        employer: "ディアン・ヌスワントロ大学",
        role: "情報技術学士",
      },
    ],
  },
};

const base = import.meta.env.BASE_URL.replace(/\/$/u, "");

export function localUrl(language: Language, page = "") {
  const locale = language === "ja" ? "ja/" : "";
  return `${base}/${locale}${page}`;
}
