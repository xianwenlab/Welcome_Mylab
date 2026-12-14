// 网站数据的类型定义与兜底默认值
import raw from './defaults.json'

export interface Member {
  name: string
  role: string
  title?: string
  email?: string
  avatar?: string
  orcid?: string
  cnki?: string
  research?: string
}

export interface Publication {
  year: number
  authors: string
  title: string
  venue: string
  link?: string
}

export interface NewsItem {
  date: string
  content: string
}

export interface ResearchDirection {
  title: string
  description: string
  keywords: string[]
}

export interface GroupInfo {
  name: string
  nameEn: string
  university: string
  department: string
  slogan: string
  intro: string
  address: string
  email: string
}

export interface SiteData {
  groupInfo: GroupInfo
  pi: Member
  members: Member[]
  researchDirections: ResearchDirection[]
  publications: Publication[]
  news: NewsItem[]
  joinUs: { message: string }
}

export const defaultData = raw as unknown as SiteData

/** 运行时内容文件（部署后位于站点根目录） */
export const DATA_URL = './content.json'

/** 提交到 GitHub 仓库时默认写入的路径 */
export const DEFAULT_REMOTE_PATH = 'public/content.json'
