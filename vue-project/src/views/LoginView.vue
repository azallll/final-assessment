<template>
  <div class="login-view">
    <div class="login-container">
      <div class="login-header">
        <span class="register-link" @click="$router.push('/register')">Зарегистрироваться</span>
      </div>
      <h1 class="login-title">ВХОД</h1>
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-group">
          <input 
            type="text" 
            v-model="login" 
            placeholder="Логин" 
            required 
            class="form-input"
            :class="{ 'error': loginError }"
            @blur="validateLogin"
          >
          <div v-if="loginError" class="error-message">{{ loginError }}</div>
        </div>
        <div class="form-group">
          <input 
            type="password" 
            v-model="password" 
            placeholder="Пароль" 
            required 
            class="form-input"
            :class="{ 'error': passwordError }"
            @blur="validatePassword"
          >
          <div v-if="passwordError" class="error-message">{{ passwordError }}</div>
        </div>
        <div v-if="formError" class="form-error">{{ formError }}</div>
        <button type="submit" class="login-btn">Войти</button>
      </form>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { useUsersStore } from '@/stores/users'

export default {
  name: 'LoginView',
  data() {
    return {
      login: '',
      password: '',
      loginError: '',
      passwordError: '',
      formError: ''
    }
  },
  methods: {
    validateLogin() {
      const usersStore = useUsersStore()
      this.loginError = usersStore.validateLogin(this.login)
    },
    validatePassword() {
      const usersStore = useUsersStore()
      this.passwordError = usersStore.validatePassword(this.password)
    },
    handleLogin() {
      this.validateLogin()
      this.validatePassword()
      
      if (this.loginError || this.passwordError) {
        return
      }
      
      const authStore = useAuthStore()
      const result = authStore.login(this.login, this.password)
      
      if (result.success) {
        this.$router.push('/')
      } else {
        this.formError = result.error
      }
    }
  }
}
</script>

<style scoped>
.login-view {
  min-height: 100vh;
  background: #161516 url('/images/back.png') no-repeat center center;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-container {
  background: #ffffff;
  border: 1px solid #ffffff;
  padding: 60px 40px 40px 40px;
  width: 400px;
  min-height: 380px;
  position: relative;
  border-radius: 0;
}

.login-header {
  position: absolute;
  top: 20px;
  right: 20px;
}

.register-link {
  color: #D58C51;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 600;
  transition: color 0.2s ease;
}

.register-link:hover {
  color: #bf7a45;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #161516;
  margin: 0 0 30px 0;
  font-family: 'Montserrat', sans-serif;
  text-align: center;
}

.login-form {
  width: 100%;
}

.form-group {
  margin-bottom: 15px;
}

.form-input {
  width: 100%;
  padding: 16px 24px;
  background: #ffffff;
  border: 1px solid #D58C51;
  color: #161516;
  font-size: 16px;
  font-family: 'Montserrat', sans-serif;
  outline: none;
  border-radius: 61px;
}

.form-input::placeholder {
  color: #666666;
}

.form-input:focus {
  border-color: #bf7a45;
}

.form-input.error {
  border-color: #ff4444;
}

.login-btn {
  width: 200px;
  background: #D58C51;
  color: #161516;
  border: 1px solid #D58C51;
  padding: 16px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
  transition: all 0.2s ease;
  margin: 0 auto;
  display: block;
  border-radius: 0;
  margin-top: 10px;
}

.login-btn:hover {
  background: transparent;
  color: #D58C51;
}

.error-message {
  color: #ff4444;
  font-size: 12px;
  margin-top: 5px;
  font-family: 'Montserrat', sans-serif;
  padding-left: 24px;
}

.form-error {
  color: #ff4444;
  font-size: 14px;
  text-align: center;
  margin-bottom: 10px;
  font-family: 'Montserrat', sans-serif;
}
</style>