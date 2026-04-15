import { request } from '../utils/http'

// 使用 JSONPlaceholder posts 模拟小说人物资源（可替换为真实 /api/novel-characters）
const baseUrl = 'https://jsonplaceholder.typicode.com/posts'

const mapPostToCharacter = (p) => ({
  id: p.id,
  name: String(p.title || '').slice(0, 80),
  novelTitle: `《示例作品${(Number(p.id) % 8) + 1}》`,
  role: ['protagonist', 'supporting', 'antagonist'][Number(p.id) % 3],
  desc: String(p.body || '')
    .replace(/\n/g, ' ')
    .slice(0, 200),
  alive: Number(p.id) % 2 === 0,
})

const mapFormToPostPayload = (f) => ({
  title: f.name,
  body: f.desc,
  userId: 1,
})

export const fetchNovelCharactersPage = async (params) => {
  const page = Number(params?.page || 1)
  const pageSize = Number(params?.pageSize || 10)
  const keyword = String(params?.keyword || '').trim().toLowerCase()

  const res = await request(
    {
      url: baseUrl,
      method: 'GET',
      params: { _page: page, _limit: pageSize },
    },
    { raw: true },
  )

  let items = Array.isArray(res.data) ? res.data.map(mapPostToCharacter) : []
  const total = Number(res.headers?.['x-total-count'] || 0)

  if (keyword) {
    items = items.filter(
      (c) =>
        c.name.toLowerCase().includes(keyword) ||
        c.novelTitle.toLowerCase().includes(keyword) ||
        c.desc.toLowerCase().includes(keyword),
    )
  }

  return { items, total: keyword ? items.length : total }
}

export const createNovelCharacter = async (data) => {
  await request({ url: baseUrl, method: 'POST', data: mapFormToPostPayload(data) })
}

export const updateNovelCharacter = async (id, data) => {
  await request({
    url: `${baseUrl}/${encodeURIComponent(String(id))}`,
    method: 'PUT',
    data: { ...mapFormToPostPayload(data), id },
  })
}

export const deleteNovelCharacter = async (id) => {
  await request({ url: `${baseUrl}/${encodeURIComponent(String(id))}`, method: 'DELETE' })
}
