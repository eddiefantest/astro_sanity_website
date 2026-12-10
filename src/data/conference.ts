import { createClient } from "@sanity/client";

export interface ConferenceTheme {
  titleEn: string;
  titleZh: string;
  descriptionEn: string;
  descriptionZh: string;
}

export interface ConferenceNews {
  labelEn: string;
  labelZh: string;
  titleEn: string;
  titleZh: string;
  url: string;
}

export interface Conference {
  titleEn: string;
  titleZh: string;
  taglineEn: string;
  taglineZh: string;
  dateLabel: string;
  dateLabelZh: string;
  venueEn: string;
  venueZh: string;
  aboutEn: string;
  aboutZh: string;
  themes: ConferenceTheme[];
  news: ConferenceNews[];
  organizerEn: string;
  organizerZh: string;
  supporterEn: string;
  supporterZh: string;
}

const sampleConference: Conference = {
  titleEn: "Technology & Chinese Language Education",
  titleZh: "科技與中文教育",
  taglineEn:
    "A meeting place for educators, researchers and makers shaping the next chapter of Chinese-language learning.",
  taglineZh: "匯聚教育工作者、研究者與創新者，共同探索中文學習的未來。",
  dateLabel: "2026 · HONG KONG",
  dateLabelZh: "2026 年 · 香港",
  venueEn: "Hong Kong · Venue to be announced",
  venueZh: "香港 · 地點即將公布",
  aboutEn:
    "TechCLE brings people across disciplines together to share new ideas, exchange practical experience and imagine more human-centred ways to learn and teach Chinese with technology.",
  aboutZh:
    "TechCLE 匯聚不同領域的夥伴，分享創新理念與實踐經驗，一同探索以人為本的科技中文教與學。",
  themes: [
    {
      titleEn: "Learning, reimagined",
      titleZh: "重新想像學習",
      descriptionEn:
        "Explore thoughtful uses of emerging tools in language classrooms and independent learning.",
      descriptionZh: "探索新興工具在語文課堂與自主學習中的創新應用。",
    },
    {
      titleEn: "Language for everyone",
      titleZh: "讓語言連結每個人",
      descriptionEn:
        "Share inclusive approaches that welcome learners with different voices, needs and goals.",
      descriptionZh: "交流共融的教學方法，回應多元學習者的聲音、需要與目標。",
    },
    {
      titleEn: "Research into practice",
      titleZh: "由研究走進實踐",
      descriptionEn:
        "Connect evidence, creative practice and the people building what's next.",
      descriptionZh: "連結研究成果、創意實踐與推動未來的同行者。",
    },
  ],
  news: [
    {
      labelEn: "Latest update",
      labelZh: "最新消息",
      titleEn: "Call for contributions",
      titleZh: "投稿及分享邀請",
      url: "#contact",
    },
    {
      labelEn: "For participants",
      labelZh: "參與資訊",
      titleEn: "Conference guide",
      titleZh: "會議指南",
      url: "#details",
    },
  ],
  organizerEn: "Conference organizing team",
  organizerZh: "會議籌備團隊",
  supporterEn: "Community partners",
  supporterZh: "社群合作夥伴",
};

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET || "production";

const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2025-01-01",
      useCdn: import.meta.env.PROD,
    })
  : null;

const conferenceQuery = `*[_type == "conference"] | order(_updatedAt desc)[0] {
  titleEn, titleZh, taglineEn, taglineZh, dateLabel, dateLabelZh, venueEn, venueZh,
  aboutEn, aboutZh, themes[] { titleEn, titleZh, descriptionEn, descriptionZh },
  news[] { labelEn, labelZh, titleEn, titleZh, url },
  organizerEn, organizerZh, supporterEn, supporterZh
}`;

export async function getConference(): Promise<Conference> {
  if (!client) return sampleConference;

  const publishedConference = await client.fetch<Conference | null>(conferenceQuery);
  return publishedConference ?? sampleConference;
}
