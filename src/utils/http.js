import axios from 'axios'

/**
 * 统一的 axios 实例（可在这里设置 baseURL / headers / token 等）
 * 目标：
 * - 统一捕捉 404/401/500/超时/断网 等错误，并归一化成可读的中文信息
 * - 对 RESTful API 提供资源包装器，让调用方更轻松
 */
export const http = axios.create({
  timeout: 15000,
})

export class ApiError extends Error {
  /**
   * @param {string} message 给用户看的中文信息
   * @param {{status?: number, code?: string, data?: any, url?: string, method?: string}} meta
   */
  constructor(message, meta = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = meta.status
    this.code = meta.code
    this.data = meta.data
    this.url = meta.url
    this.method = meta.method
  }
}

function parseError(err) {
  const cfg = err?.config
  const url = cfg?.url
  const method = cfg?.method?.toUpperCase()

  // axios：有 response 代表服务端有返回；无 response 多为网络/超时/跨域等
  const status = err?.response?.status
  const data = err?.response?.data

  // 优先使用后端返回的 message（兼容常见字段）
  const backendMessage =
    data?.message || data?.msg || data?.error || (typeof data === 'string' ? data : '')

  let message = '请求失败'

  if (err?.code === 'ECONNABORTED' || /timeout/i.test(String(err?.message))) {
    message = '请求超时，请稍后重试'
  } else if (!err?.response) {
    message = '网络异常，请检查网络连接'
  } else if (status === 401) {
    message = backendMessage || '未登录或登录已过期（401）'
  } else if (status === 403) {
    message = backendMessage || '没有权限访问该资源（403）'
  } else if (status === 404) {
    message = backendMessage || '接口不存在（404）'
  } else if (status >= 500) {
    message = backendMessage || '服务器异常（5xx）'
  } else if (status >= 400) {
    message = backendMessage || `请求参数或业务错误（${status}）`
  } else if (backendMessage) {
    message = backendMessage
  }

  return new ApiError(message, { status, data, url, method, code: err?.code })
}

http.interceptors.response.use(
  (res) => res,
  (err) => {
    // 统一把 axios 的错误变成 ApiError，调用方只需要处理一种错误类型
    return Promise.reject(parseError(err))
  },
)

/**
 * 统一请求入口：默认返回 res.data（最常见用法）
 * @param {import('axios').AxiosRequestConfig} config
 * @param {{raw?: boolean}} options raw=true 时返回完整 AxiosResponse
 */
export async function request(config, options = {}) {
  const res = await http.request(config)
  return options.raw ? res : res.data
}

/**
 * 轻量 API 包装：更接近“直接调用”的体验
 */
export const api = {
  get(url, config) {
    return request({ ...(config || {}), url, method: 'GET' })
  },
  post(url, data, config) {
    return request({ ...(config || {}), url, data, method: 'POST' })
  },
  put(url, data, config) {
    return request({ ...(config || {}), url, data, method: 'PUT' })
  },
  patch(url, data, config) {
    return request({ ...(config || {}), url, data, method: 'PATCH' })
  },
  delete(url, config) {
    return request({ ...(config || {}), url, method: 'DELETE' })
  },
}

/**
 * RESTful 资源包装器
 * 用法：
 *   const users = createResource('/api/users')
 *   users.list({ page: 1 })
 *   users.get(1)
 *   users.create({name:'a'})
 *   users.update(1, {...})
 *   users.patch(1, {...})
 *   users.remove(1)
 */
export function createResource(baseUrl, options = {}) {
  const urlOf = (id) => {
    const clean = String(baseUrl).replace(/\/+$/, '')
    return id == null ? clean : `${clean}/${encodeURIComponent(String(id))}`
  }

  const idKey = options.idKey || 'id'

  return {
    baseUrl: urlOf(),
    list(params, config) {
      return api.get(urlOf(), { ...(config || {}), params })
    },
    get(id, config) {
      return api.get(urlOf(id), config)
    },
    create(data, config) {
      return api.post(urlOf(), data, config)
    },
    update(id, data, config) {
      return api.put(urlOf(id), data, config)
    },
    patch(id, data, config) {
      return api.patch(urlOf(id), data, config)
    },
    remove(id, config) {
      return api.delete(urlOf(id), config)
    },
    // 允许直接传对象，自动取 id
    updateByEntity(entity, data, config) {
      const id = entity?.[idKey]
      return api.put(urlOf(id), data ?? entity, config)
    },
    removeByEntity(entity, config) {
      const id = entity?.[idKey]
      return api.delete(urlOf(id), config)
    },
  }
}

