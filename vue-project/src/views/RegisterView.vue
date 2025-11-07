<template>
  <div class="register-view">
    <div class="register-container">
      <div class="register-header">
        <span class="login-link" @click="$router.push('/login')">Войти</span>
      </div>
      <h1 class="register-title">РЕГИСТРАЦИЯ</h1>
      <form class="register-form" @submit.prevent="handleRegister">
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
        <div class="checkbox-group">
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="agreeUpdates" 
              class="checkbox-input"
            >
            <span class="checkmark"></span>
            Я согласен получать обновления на почту
          </label>
        </div>
        <div class="button-container">
          <button type="submit" class="register-btn">Зарегистрироваться</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { useUsersStore } from '@/stores/users'

export default {
  name: 'RegisterView',
  data() {
    return {
      login: '',
      password: '',
      agreeUpdates: false,
      loginError: '',
      passwordError: ''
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
    handleRegister() {
      this.validateLogin()
      this.validatePassword()
      
      if (this.loginError || this.passwordError) {
        return
      }
      
      const authStore = useAuthStore()
      authStore.register(this.login, this.password, this.agreeUpdates)
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.register-view {
  min-height: 100vh;
  background: #161516 url('/images/back.png') no-repeat center center;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.register-container {
  background: #ffffff;
  border: 1px solid #ffffff;
  padding: 60px 40px 40px 40px;
  width: 400px;
  min-height: 380px;
  position: relative;
  border-radius: 0;
}

.register-header {
  position: absolute;
  top: 20px;
  right: 20px;
}

.login-link {
  color: #D58C51;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 600;
  transition: color 0.2s ease;
}

.login-link:hover {
  color: #bf7a45;
}

.register-title {
  font-size: 28px;
  font-weight: 700;
  color: #161516;
  margin: 0 0 20px 0;
  font-family: 'Montserrat', sans-serif;
  text-align: center;
}

.register-form {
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

.checkbox-group {
  margin-bottom: 20px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  color: #666666;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  cursor: pointer;
}

.checkbox-input {
  display: none;
}

.checkmark {
  width: 20px;
  height: 20px;
  border: 1px solid #D58C51;
  border-radius: 50%;
  margin-right: 10px;
  position: relative;
  transition: all 0.2s ease;
}

.checkbox-input:checked + .checkmark {
  background: #D58C51;
}

.checkbox-input:checked + .checkmark::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 2px;
  width: 6px;
  height: 10px;
  border: solid #ffffff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.button-container {
  display: flex;
  justify-content: center;
  width: 100%;
}

.register-btn {
  background: #D58C51;
  color: #161516;
  border: 1px solid #D58C51;
  padding: 16px 32px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
  transition: all 0.2s ease;
  border-radius: 0;
  white-space: nowrap;
}

.register-btn:hover {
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
</style>