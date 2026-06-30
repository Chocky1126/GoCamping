import type { CampDetail, CampListQuery, CampListResult } from './camp'

export const MOCK_CAMPS: CampDetail[] = [
  {
    id: 1,
    name: '溪谷松林营地',
    cover_image: '',
    images: [],
    address: '湖州安吉 · 山川乡溪谷路 18 号',
    latitude: 30.638262,
    longitude: 119.680353,
    camp_type: '森林',
    facilities: '公共卫浴、热水、营火区、天幕区、轻餐吧',
    parking_info: '营地入口 200 米内有免费停车位，周末建议提前到达。',
    price_desc: '自带装备 128 元/人，含场地、热水和公共区域使用。',
    open_time: '周五 14:00 - 周日 18:00',
    phone: '0572-0000000',
    score: '4.8'
  },
  {
    id: 2,
    name: '湖畔星空营地',
    cover_image: '',
    images: [],
    address: '杭州淳安 · 千岛湖东岸观景线',
    latitude: 29.608857,
    longitude: 119.029934,
    camp_type: '湖畔',
    facilities: '观星平台、洗手间、淋浴、补给小站、亲水栈道',
    parking_info: '自驾可停营位旁，夜间 22:00 后车辆不建议进出。',
    price_desc: '营位 198 元/顶，节假日价格以营地通知为准。',
    open_time: '每日 10:00 - 22:00',
    phone: '0571-1111111',
    score: '4.7'
  }
]

export function getMockCampList(params: CampListQuery = {}): CampListResult {
  const page = Number(params.page || 1)
  const pageSize = Number(params.page_size || 10)
  const keyword = String(params.keyword || '').trim()
  const campType = String(params.camp_type || '').trim()

  const filtered = MOCK_CAMPS.filter((camp) => {
    const matchesKeyword =
      keyword.length === 0 ||
      camp.name.includes(keyword) ||
      camp.address?.includes(keyword) ||
      camp.facilities?.includes(keyword)
    const matchesType = campType.length === 0 || camp.camp_type === campType

    return matchesKeyword && matchesType
  })

  const start = (page - 1) * pageSize
  const list = filtered.slice(start, start + pageSize).map((camp) => ({
    id: camp.id,
    name: camp.name,
    cover_image: camp.cover_image,
    address: camp.address,
    facilities: camp.facilities,
    camp_type: camp.camp_type,
    score: camp.score
  }))

  return {
    list,
    total: filtered.length
  }
}

export function getMockCampDetail(id: number): CampDetail {
  const camp = MOCK_CAMPS.find((item) => item.id === id)

  if (!camp) {
    throw new Error('营地不存在')
  }

  return camp
}
