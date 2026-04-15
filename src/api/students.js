import { request } from '../utils/http'

// 使用 JSONPlaceholder 的 users 模拟学生资源（可替换为真实 /api/students）
const baseUrl = 'https://jsonplaceholder.typicode.com/users'

function mapUserToStudent(u) {
  return {
    id: u.id,
    studentNo: String(u.username || ''),
    name: String(u.name || ''),
    email: String(u.email || ''),
    className: `计算机${(Number(u.id) % 4) + 1}班`,
    status: Number(u.id) % 2 === 0,
  }
}

function mapStudentToUserPayload(s) {
  return {
    name: s.name,
    username: s.studentNo,
    email: s.email,
  }
}

/**
 * 分页查询
 * @param {{ page: number, pageSize: number, keyword?: string }} params
 */
export async function fetchStudentsPage(params) {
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

  let items = Array.isArray(res.data) ? res.data.map(mapUserToStudent) : []
  const total = Number(res.headers?.['x-total-count'] || 0)

  if (keyword) {
    items = items.filter(
      (s) =>
        s.name.toLowerCase().includes(keyword) ||
        s.studentNo.toLowerCase().includes(keyword) ||
        s.email.toLowerCase().includes(keyword),
    )
  }

  return { items, total: keyword ? items.length : total }
}

export async function createStudent(data) {
  const payload = mapStudentToUserPayload(data)
  await request({ url: baseUrl, method: 'POST', data: payload })
}

export async function updateStudent(id, data) {
  const payload = { ...mapStudentToUserPayload(data), id }
  await request({ url: `${baseUrl}/${encodeURIComponent(String(id))}`, method: 'PUT', data: payload })
}

export async function deleteStudent(id) {
  await request({ url: `${baseUrl}/${encodeURIComponent(String(id))}`, method: 'DELETE' })
}
