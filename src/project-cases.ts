import type { Language } from "./content";
import { content, featuredProject, pastifixProject } from "./content";

interface CaseCopy {
  caseDescription: string;
  projectRole: string;
  readCase: string;
  sections: readonly { heading: string; text: string }[];
  source: string;
}

interface CasePreview {
  alt: Record<Language, string>;
  height: number;
  image: string;
  width: number;
}

interface CaseProject {
  copy: (language: Language) => CaseCopy;
  live?: string;
  name: string;
  previews: readonly CasePreview[];
  repository: string;
  stack: string;
}

const ravenlinkCopy = {
  en: {
    caseDescription:
      "Ravenlink is a bio-link builder for arranging links, styling a public profile, and tracking clicks.",
    projectRole: "Bio-link builder",
    readCase: "Read the Ravenlink case study",
    sections: [
      {
        heading: "Arranging the profile",
        text: "The editor separates available links from the ones currently on the profile. Dragging a link into a slot makes it visible, and moving it between slots changes its order.",
      },
      {
        heading: "Previewing design changes",
        text: "The mobile preview shows changes to colors, typography, and link order alongside the editor so creators can check the public layout while they work.",
      },
      {
        heading: "Managing links after publishing",
        text: "Creators can schedule when a link appears and use the click counts to see which links people open.",
      },
    ],
    source: "View Ravenlink on GitHub",
  },
  ja: {
    caseDescription:
      "Ravenlinkは、プロフィール用リンクの並べ替え、見た目の調整、クリック数の確認ができるツールです。",
    projectRole: "プロフィールリンク作成ツール",
    readCase: "Ravenlinkの制作詳細を読む",
    sections: [
      {
        heading: "プロフィールのリンクを並べる",
        text: "エディターでは未公開のリンクと公開中のリンクを分けています。枠へドラッグすると公開され、枠を移動すると表示順が変わります。",
      },
      {
        heading: "見た目をその場で確認する",
        text: "色、書体、リンクの順番を変更すると、隣のモバイルプレビューに反映されます。編集中でも公開ページの見え方を確認できます。",
      },
      {
        heading: "公開後のリンク管理",
        text: "リンクの表示期間を設定でき、クリック数から閲覧者がどのリンクを開いたかを確認できます。",
      },
    ],
    source: "GitHubでRavenlinkを見る",
  },
};

const ravencardCopy = {
  en: {
    caseDescription:
      "RavenCard is a mobile-first Japanese study app with flashcards, pronunciation, and quizzes.",
    projectRole: "Japanese study app",
    readCase: "Read the RavenCard case study",
    sections: [
      {
        heading: "Practicing one card at a time",
        text: "The study screen shows one character or word at a time. Learners can flip the card for its reading and meaning, listen to pronunciation, or switch to quizzes and writing practice.",
      },
      {
        heading: "Keeping track of what needs review",
        text: "Learners mark cards according to how well they remember them. Progress is stored on the device so they can return to the cards they still need to practice.",
      },
      {
        heading: "Making practice available offline",
        text: "RavenCard can be installed from a supported browser. Its service worker caches the app and study data so learners can continue offline after those resources have been loaded.",
      },
    ],
    source: "View RavenCard on GitHub",
  },
  ja: {
    caseDescription:
      "RavenCardは、フラッシュカード、読み上げ、クイズで日本語を学ぶスマートフォン向けのアプリです。",
    projectRole: "日本語学習アプリ",
    readCase: "RavenCardの制作詳細を読む",
    sections: [
      {
        heading: "カードを一枚ずつ学ぶ",
        text: "学習画面には文字や単語を一つずつ表示します。カードを裏返して読み方と意味を確認し、発音を聞いたり、クイズや書き取りに切り替えたりできます。",
      },
      {
        heading: "復習が必要なカードを記録する",
        text: "覚えた度合いをカードごとに記録できます。進み具合は端末に保存されるため、まだ練習が必要なカードに戻れます。",
      },
      {
        heading: "オフラインでも練習する",
        text: "対応ブラウザからアプリをインストールできます。サービスワーカーがアプリと学習データをキャッシュするため、読み込み後はオフラインでも学習を続けられます。",
      },
    ],
    source: "GitHubでRavenCardを見る",
  },
};

export const projectCases = {
  ravenfiles: {
    ...featuredProject,
    copy: (language) => content[language],
    previews: [
      {
        image: "ravenfiles-desktop.webp",
        width: 1280,
        height: 720,
        alt: {
          en: "Ravenfiles homepage with its tool search and a list of common file tasks",
          ja: "ツール検索とよく使うファイル操作が並ぶRavenfilesのトップページ",
        },
      },
      {
        image: featuredProject.image,
        width: 780,
        height: featuredProject.imageHeight,
        alt: {
          en: "Ravenfiles tool catalog on a phone",
          ja: "スマートフォンで表示したRavenfilesのツール一覧",
        },
      },
    ],
  },
  ravenlink: {
    name: "Ravenlink",
    repository: "https://github.com/xzhrael/ravenlink",
    live: "https://ravenlink-app.vercel.app/",
    stack: "Next.js · Prisma · MySQL",
    copy: (language) => ravenlinkCopy[language],
    previews: [
      {
        image: "ravenlink-desktop.webp",
        width: 1280,
        height: 760,
        alt: {
          en: "Ravenlink homepage with its sample bio-link profile",
          ja: "プロフィールリンクのサンプルが表示されたRavenlinkのトップページ",
        },
      },
    ],
  },
  ravencard: {
    name: "RavenCard",
    repository: "https://github.com/xzhrael/ravencard",
    live: "https://xzhrael.github.io/ravencard/",
    stack: "JavaScript · PWA",
    copy: (language) => ravencardCopy[language],
    previews: [
      {
        image: "ravencard-mobile.webp",
        width: 780,
        height: 1480,
        alt: {
          en: "RavenCard mobile study screen showing a Japanese flashcard",
          ja: "日本語のフラッシュカードが表示されたRavenCardの学習画面",
        },
      },
    ],
  },
  pastifix: {
    ...pastifixProject,
    copy: (language) => content[language].pastifix,
    previews: [
      {
        image: "pastifix-desktop.webp",
        width: 1280,
        height: 720,
        alt: {
          en: "PastiFIX desktop landing page for construction and repair services",
          ja: "建設・修理サービスを紹介するPastiFIXのデスクトップ画面",
        },
      },
      {
        image: pastifixProject.image,
        width: 780,
        height: pastifixProject.imageHeight,
        alt: {
          en: "PastiFIX mobile landing page with its service call to action",
          ja: "サービスへの案内が表示されたPastiFIXのモバイル画面",
        },
      },
    ],
  },
} satisfies Record<string, CaseProject>;

export type CaseId = keyof typeof projectCases;

export function getCaseProject(id: CaseId): CaseProject {
  return projectCases[id];
}

export function isCaseId(value: string): value is CaseId {
  return Object.hasOwn(projectCases, value);
}

export function casePath(id: CaseId) {
  return `work/${id}/`;
}

export function casePaths() {
  return (Object.keys(projectCases) as CaseId[]).map((project) => ({
    params: { project },
    props: { project },
  }));
}
