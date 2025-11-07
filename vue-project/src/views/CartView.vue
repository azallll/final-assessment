<template>
  <div class="cart-view">
    <header class="header">
      <div class="header-content">
        <router-link to="/" class="back-btn">
          <div class="back-icon">←</div>
        </router-link>
        <h1 class="page-title">КОРЗИНА С ВЫБРАННЫМИ ТОВАРАМИ</h1>
        <div class="header-actions"></div>
      </div>
    </header>

    <main class="cart-container">
      <div class="cart-items">
        <CartItem 
          v-for="item in cartItems" 
          :key="item.id"
          :item="item"
          @remove-item="removeFromCart"
        />
        
        <div v-if="cartItems.length === 0" class="empty-cart">
          <p>Корзина пуста</p>
          <router-link to="/" class="shop-link">Перейти к покупкам</router-link>
        </div>
      </div>
      
      <div v-if="cartItems.length > 0" class="cart-summary">
        <div class="divider"></div>
        <div class="summary-content">
          <div class="total-info">
            <h2 class="total-title">ЗАКАЗ НА СУММУ: <span class="total-amount">{{ formattedTotal }} ₽</span></h2>
          </div>
          <button class="checkout-btn">Оформить заказ</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import { useCartStore } from '@/stores/cart'
import { mapState, mapActions } from 'pinia'
import CartItem from '@/components/CartItem.vue'

export default {
  name: 'CartView',
  components: {
    CartItem
  },
  computed: {
    ...mapState(useCartStore, ['items', 'total']),
    cartItems() {
      return this.items
    },
    formattedTotal() {
      return this.total.toLocaleString('ru-RU')
    }
  },
  methods: {
    ...mapActions(useCartStore, ['removeFromCart'])
  }
}
</script>

<style scoped>
.cart-view {
  min-height: 100vh;
  background: #161516;
  display: flex;
  flex-direction: column;
}

.header {
  background: #161516;
  border-bottom: none;
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: 40px 1fr 40px;
  align-items: center;
  justify-items: center;
}

.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid #ffffff;
  border-radius: 50%;
  text-decoration: none;
  transition: all 0.2s ease;
  justify-self: start;
}

.back-btn:hover {
  background: #D58C51;
  border-color: #D58C51;
}

.back-icon {
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
  transition: color 0.2s ease;
}

.back-btn:hover .back-icon {
  color: #161516;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  letter-spacing: -0.5px;
  text-align: center;
  grid-column: 2;
}

.header-actions {
  grid-column: 3;
}

.cart-container {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.cart-items {
  flex: 1;
  padding: 0;
}

.empty-cart {
  text-align: center;
  padding: 100px 20px;
  color: #ffffff;
}

.empty-cart p {
  font-size: 20px;
  margin-bottom: 20px;
  font-weight: 500;
  font-family: 'Montserrat', sans-serif;
}

.shop-link {
  color: #D58C51;
  text-decoration: none;
  font-weight: 600;
  font-size: 16px;
  font-family: 'Montserrat', sans-serif;
  transition: color 0.2s ease;
}

.shop-link:hover {
  color: #bf7a45;
  text-decoration: underline;
}

.cart-summary {
  background: #161516;
  padding: 32px 0;
  position: sticky;
  bottom: 0;
}

.divider {
  height: 2px;
  background: #D58C51;
  width: 100%;
  margin-bottom: 32px;
}

.summary-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.total-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.total-title {
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  display: flex;
  align-items: center;
  gap: 8px;
}

.total-amount {
  font-size: 20px;
  font-weight: 400;
  color: #D58C51;
  font-family: 'Montserrat', sans-serif;
}

.checkout-btn {
  background: #D58C51;
  color: #161516;
  border: none;
  padding: 16px 48px;
  border-radius: 0;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: 'Montserrat', sans-serif;
  min-width: 200px;
}

.checkout-btn:hover {
  background: #bf7a45;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .header-content {
    padding: 0 16px;
  }
  
  .page-title {
    font-size: 24px;
  }
  
  .summary-content {
    flex-direction: column;
    gap: 20px;
    align-items: center;
    text-align: center;
    padding: 0 16px;
  }
  
  .total-title {
    font-size: 18px;
  }
  
  .total-amount {
    font-size: 18px;
  }
  
  .checkout-btn {
    padding: 14px 32px;
    min-width: 180px;
  }
}
</style>