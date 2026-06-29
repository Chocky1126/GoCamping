import type { ActivityDetail, ActivityListQuery, ActivityListResult } from './activity'

function toTimestamp(value: string) {
  return Math.floor(new Date(value).getTime() / 1000)
}

export const MOCK_ACTIVITIES: ActivityDetail[] = [
  {
    id: 1,
    title: '森林轻徒步露营',
    cover_image: '',
    address: '杭州临安',
    meeting_place: '临安青山湖地铁站 A 口',
    start_time: toTimestamp('2026-07-18T09:00:00+08:00'),
    end_time: toTimestamp('2026-07-19T15:00:00+08:00'),
    apply_deadline: toTimestamp('2026-07-16T20:00:00+08:00'),
    max_people: 20,
    joined_people: 8,
    fee: '99.00',
    difficulty: 2,
    status: 1,
    content: '轻徒步进入林间营地，适合第一次参加露营组队的新朋友。晚上安排围炉分享，第二天上午自由徒步。',
    camp_site_id: 1,
    latitude: 30.233512,
    longitude: 119.724281,
    suitable_people: '新手友好、亲子、周末短途',
    equipment: '帐篷、睡袋、防潮垫、头灯、雨具、个人餐具',
    audit_mode: 'manual',
    leader: {
      id: 3,
      nickname: '阿森',
      avatar: '',
      city: '杭州'
    },
    camp_site: {
      id: 1,
      name: '溪谷松林营地',
      address: '湖州安吉',
      score: '4.8',
      phone: '0572-0000000'
    },
    apply_status: null,
    is_favorite: false
  },
  {
    id: 2,
    title: '湖畔观星自驾营',
    cover_image: '',
    address: '湖州安吉',
    meeting_place: '安吉县城游客中心停车场',
    start_time: toTimestamp('2026-07-25T14:00:00+08:00'),
    end_time: toTimestamp('2026-07-26T11:00:00+08:00'),
    apply_deadline: toTimestamp('2026-07-23T18:00:00+08:00'),
    max_people: 12,
    joined_people: 12,
    fee: '168.00',
    difficulty: 1,
    status: 2,
    content: '湖畔车边营地，晚间观星和轻量摄影交流。营地有基础洗手间和热水，适合自驾参与。',
    camp_site_id: 2,
    latitude: 30.638262,
    longitude: 119.680353,
    suitable_people: '自驾、摄影、轻量露营',
    equipment: '天幕、露营椅、保暖衣物、移动电源',
    audit_mode: 'auto',
    leader: {
      id: 5,
      nickname: '小北',
      avatar: '',
      city: '湖州'
    },
    camp_site: {
      id: 2,
      name: '湖畔星空营地',
      address: '湖州安吉',
      score: '4.7',
      phone: '0572-1111111'
    },
    apply_status: null,
    is_favorite: true
  }
]

export function getMockActivityList(params: ActivityListQuery = {}): ActivityListResult {
  const page = Number(params.page || 1)
  const pageSize = Number(params.page_size || 10)
  const keyword = String(params.keyword || '').trim()
  const status = params.status === '' || params.status === undefined ? '' : Number(params.status)
  const campSiteId = params.camp_site_id === '' || params.camp_site_id === undefined ? '' : Number(params.camp_site_id)

  const filtered = MOCK_ACTIVITIES.filter((activity) => {
    const matchesKeyword =
      keyword.length === 0 ||
      activity.title.includes(keyword) ||
      activity.address?.includes(keyword) ||
      activity.camp_site?.name.includes(keyword)
    const matchesStatus = status === '' || activity.status === status
    const matchesCamp = campSiteId === '' || activity.camp_site_id === campSiteId

    return matchesKeyword && matchesStatus && matchesCamp
  })

  const start = (page - 1) * pageSize
  const list = filtered.slice(start, start + pageSize).map((activity) => ({
    id: activity.id,
    title: activity.title,
    cover_image: activity.cover_image,
    address: activity.address,
    start_time: activity.start_time,
    max_people: activity.max_people,
    joined_people: activity.joined_people,
    fee: activity.fee,
    difficulty: activity.difficulty,
    status: activity.status
  }))

  return {
    list,
    total: filtered.length
  }
}

export function getMockActivityDetail(id: number): ActivityDetail {
  const activity = MOCK_ACTIVITIES.find((item) => item.id === id)

  if (!activity) {
    throw new Error('活动不存在')
  }

  return activity
}
