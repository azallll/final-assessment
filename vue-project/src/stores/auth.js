import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useUsersStore } from './users'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = ref(false)
  const usersStore = useUsersStore()

  function login(login, password) {
    const user = usersStore.findUserByLogin(login)
    if (user && user.password === password) {
      this.user = {
        login: user.login,
        agreeUpdates: user.agreeUpdates
      }
      this.isAuthenticated = true
      localStorage.setItem('user', JSON.stringify(this.user))
      localStorage.setItem('isAuthenticated', 'true')
      return { success: true }
    }
    return { success: false, error: 'Неверный логин или пароль' }
  }

  function register(login, password, agreeUpdates) {
    usersStore.registerUser(login, password, agreeUpdates)
    this.user = {
      login: login,
      agreeUpdates: agreeUpdates
    }
    this.isAuthenticated = true
    localStorage.setItem('user', JSON.stringify(this.user))
    localStorage.setItem('isAuthenticated', 'true')
    return { success: true }
  }

  function logout() {
    this.user = null
    this.isAuthenticated = false
    localStorage.removeItem('user')
    localStorage.removeItem('isAuthenticated')
  }

  function checkAuth() {
    const savedUser = localStorage.getItem('user')
    const savedAuth = localStorage.getItem('isAuthenticated')
    
    if (savedUser && savedAuth === 'true') {
      this.user = JSON.parse(savedUser)
      this.isAuthenticated = true
    }
  }

  return {
    user,
    isAuthenticated,
    login,
    register,
    logout,
    checkAuth
  }
})