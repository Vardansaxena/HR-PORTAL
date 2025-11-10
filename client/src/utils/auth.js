const TOKEN_KEY = 'hrc_token'
const USER_KEY = 'hrc_user'

export const saveAuth = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}
export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const getUser = () => {
  const s = localStorage.getItem(USER_KEY)
  return s ? JSON.parse(s) : null
}
export const logout = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}
