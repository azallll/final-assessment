import { ref } from 'vue'

export const useUsersStore = () => {
  const users = ref(JSON.parse(localStorage.getItem('users') || '[]'))
  
  const saveUsers = () => {
    localStorage.setItem('users', JSON.stringify(users.value))
  }
  
  const findUserByLogin = (login) => {
    return users.value.find(user => user.login === login)
  }
  
  const registerUser = (login, password, agreeUpdates) => {
    const existingUser = findUserByLogin(login)
    if (existingUser) {
      existingUser.password = password
      existingUser.agreeUpdates = agreeUpdates
    } else {
      users.value.push({
        login,
        password,
        agreeUpdates
      })
    }
    saveUsers()
  }
  
  const validateLogin = (login) => {
    if (!login) return 'Поле не может быть пустым'
    if (login.length < 4) return 'Логин должен содержать минимум 4 символа'
    return null
  }
  
  const validatePassword = (password) => {
    if (!password) return 'Поле не может быть пустым'
    if (password.length < 4) return 'Пароль должен содержать минимум 4 символа'
    return null
  }
  
  return {
    users,
    findUserByLogin,
    registerUser,
    validateLogin,
    validatePassword
  }
}