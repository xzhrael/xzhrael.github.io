export type Language = "en" | "ja";

export const profile = {
  email: "bagus.surya1712@gmail.com",
  github: "https://github.com/xzhrael",
  linkedIn: "https://www.linkedin.com/in/bagussuryamahendra/",
  project: "https://github.com/xzhrael/PastiFIX",
};

export const content = {
  en: {
    about: "About",
    aboutText:
      "I’m a recent Information Technology graduate from Universitas Dian Nuswantoro, with hands-on experience building responsive web interfaces. I’m looking for a junior software engineering role where I can keep working on the frontend and learn more about the systems behind it.",
    back: "Back to selected work",
    caseDescription:
      "How I contributed to the mobile frontend of PastiFIX, a marketplace for construction and repair services.",
    contact: "Contact",
    contactHeading: "Have a role in mind?",
    heroDescription:
      "I’m Bagus, a recent Information Technology graduate in Indonesia. I build responsive web interfaces and care about how they work on a phone.",
    homeDescription:
      "Bagus Surya Mahendra, junior software engineer portfolio. Explore selected frontend work, experience, and contact links.",
    language: "Language",
    location: "Central Java, Indonesia",
    name: ["Bagus Surya", "Mahendra"],
    navLabel: "Main navigation",
    photoAlt: "Portrait of Bagus Surya Mahendra",
    photoCaption: "Bagus Surya Mahendra",
    projectDescription:
      "A web marketplace project for construction and repair services. I worked on the mobile UI for presenting services and guiding visitors toward booking.",
    projectImageAlt:
      "PastiFIX service marketplace homepage on a mobile viewport",
    projectImageCaption: "PastiFIX homepage · Mobile viewport",
    projectRole: "Mobile frontend",
    readCase: "Read the PastiFIX case study",
    role: "Junior Software Engineer",
    sections: [
      {
        heading: "What the site does",
        text: "PastiFIX was designed to connect people looking for construction and repair work with service providers. The landing page introduces the services and includes a booking call to action.",
      },
      {
        heading: "My contribution",
        text: "I worked on the mobile frontend. I built responsive layouts so visitors could scan the service information and find the booking action on a small screen.",
      },
      {
        heading: "Where to see the work",
        text: "The project repository contains the source for the web application. My contribution was focused on the frontend UI.",
      },
    ],
    skip: "Skip to content",
    source: "View PastiFIX on GitHub",
    work: "Selected work",
    workLink: "View selected work",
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
      "ディアン・ヌスワントロ大学で情報技術を学び、画面サイズに対応したウェブUIの実装を経験しました。フロントエンドの経験を活かしながら、その裏側の仕組みも学べるジュニアソフトウェアエンジニアの仕事を探しています。",
    back: "制作実績に戻る",
    caseDescription:
      "建設・修理サービスのマッチングサイト「PastiFIX」で担当した、モバイル向けフロントエンドの紹介です。",
    contact: "お問い合わせ",
    contactHeading: "採用についてのお問い合わせ",
    heroDescription:
      "インドネシア出身のバグスです。大学で情報技術を学び、スマートフォンでも使いやすいウェブUIを実装しています。",
    homeDescription:
      "バグス・スルヤ・マヘンドラのポートフォリオ。フロントエンドの制作実績、経歴、連絡先を掲載しています。",
    language: "言語",
    location: "インドネシア・中部ジャワ州",
    name: ["Bagus Surya", "Mahendra"],
    navLabel: "メインナビゲーション",
    photoAlt: "バグス・スルヤ・マヘンドラのプロフィール写真",
    photoCaption: "バグス・スルヤ・マヘンドラ",
    projectDescription:
      "建設・修理サービスのマッチングサイトです。サービスを紹介し、予約へ案内するモバイル向けUIを担当しました。",
    projectImageAlt: "モバイル画面で表示したPastiFIXのトップページ",
    projectImageCaption: "PastiFIXのトップページ・モバイル表示",
    projectRole: "モバイル向けフロントエンド",
    readCase: "PastiFIXの制作詳細を読む",
    role: "ジュニアソフトウェアエンジニア",
    sections: [
      {
        heading: "サイトの概要",
        text: "PastiFIXは、建設や修理を依頼したい人とサービス提供者をつなぐためのサイトです。トップページにはサービスの紹介と予約への案内があります。",
      },
      {
        heading: "担当したこと",
        text: "モバイル向けフロントエンドを担当しました。小さな画面でもサービス情報を読みやすく、予約への案内を見つけやすいよう、レスポンシブなレイアウトを実装しました。",
      },
      {
        heading: "ソースコード",
        text: "ウェブアプリのソースコードはプロジェクトのリポジトリで確認できます。私の担当範囲はフロントエンドのUIです。",
      },
    ],
    skip: "本文へ移動",
    source: "GitHubでPastiFIXを見る",
    work: "制作実績",
    workLink: "制作実績を見る",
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
