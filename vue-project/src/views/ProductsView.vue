<template>
  <div class="products-view">
    <header class="header">
      <div class="header-content">
        <h1 class="page-title">НАША ПРОДУКЦИЯ</h1>
        <div class="header-actions">
          <div class="cart-info">
            <router-link to="/cart" class="cart-link">
              <div class="cart-text">
                <span class="cart-count">{{ cartItemsCount }} товара</span>
                <span class="cart-total">на сумму {{ formattedTotal }} ₽</span>
              </div>
              <div class="cart-icon-wrapper">
                <img src="/images/supermarket 1.png" alt="Корзина" class="cart-icon" />
                <span class="cart-badge" v-if="cartItemsCount > 0">{{ cartItemsCount }}</span>
              </div>
            </router-link>
          </div>
          <button v-if="isAuthenticated" @click="handleLogout" class="logout-btn">Выйти</button>
          <button v-else @click="$router.push('/login')" class="login-btn">Войти</button>
        </div>
      </div>
    </header>

    <main class="products-container">
      <div class="products-grid">
        <ProductCard 
          v-for="product in products" 
          :key="product.id"
          :product="product"
          @add-to-cart="handleAddToCart"
          @open-modal="openProductModal"
        />
      </div>
    </main>

    <ProductModal 
      v-if="selectedProduct"
      :product="selectedProduct"
      @close="closeProductModal"
      @add-to-cart="handleAddToCart"
    />
  </div>
</template>

<script>
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import ProductCard from '@/components/ProductCard.vue'
import ProductModal from '@/components/ProductModal.vue'

export default {
  name: 'ProductsView',
  components: {
    ProductCard,
    ProductModal
  },
  setup() {
    const cartStore = useCartStore()
    const authStore = useAuthStore()
    const { itemsCount, total } = storeToRefs(cartStore)
    const { isAuthenticated } = storeToRefs(authStore)

    return {
      itemsCount,
      total,
      isAuthenticated,
      cartStore,
      authStore
    }
  },
  data() {
    return {
      products: [
        {
          id: 1,
          name: 'Устрицы по рокфеллеровски',
          description: 'Нежные устрицы с шпинатом и сыром',
          fullDescription: 'Нежные устрицы, запеченные с шпинатом, луком и панировочными сухарями по классическому рецепту Рокфеллера. Подаются с лимоном и соусом из белого вина. Идеальное сочетание морской свежести и насыщенного сливочного вкуса.',
          price: 2700,
          image: '/images/oysters.png',
        },
        {
          id: 2,
          name: 'Свиные ребрышки на гриле с зеленью',
          description: 'Ароматные ребрышки с соусом барбекю',
          fullDescription: 'Свиные ребрышки, маринованные в медово-соевом соусе с чесноком и специями, приготовленные на углях до золотистой корочки. Подаются со свежей зеленью и домашним барбекю соусом. Мясо тает во рту и легко отделяется от кости.',
          price: 1600,
          image: '/images/ribs.png',
        },
        {
          id: 3,
          name: 'Креветки по-королевски в лимонном соке',
          description: 'Крупные креветки в лимонном соусе',
          fullDescription: 'Крупные тигровые креветки, обжаренные в сливочно-лимонном соусе с белым вином и чесноком. Украшены свежей петрушкой и подаются с дольками лимона. Нежное мясо креветок в сочетании с цитрусовыми нотами создает изысканный вкус.',
          price: 1820,
          image: '/images/shrimp.png',
        },
        {
          id: 4,
          name: 'Устрицы по рокфеллеровски',
          description: 'Нежные устрицы с шпинатом и сыром',
          fullDescription: 'Нежные устрицы, запеченные с шпинатом, луком и панировочными сухарями по классическому рецепту Рокфеллера. Подаются с лимоном и соусом из белого вина. Идеальное сочетание морской свежести и насыщенного сливочного вкуса.',
          price: 2700,
          image: '/images/oysters.png',
        },
        {
          id: 5,
          name: 'Устрицы по рокфеллеровски с зеленью',
          description: 'Устрицы с зеленью и сливочным соусом',
          fullDescription: 'Отборные устрицы, приготовленные по традиционному рецепту с добавлением свежей зелени и ароматных трав. Подаются с нежным сливочным соусом и хрустящими гренками. Современная интерпретация классического блюда.',
          price: 2700,
          image: '/images/oysters.png',
        },
        {
          id: 6,
          name: 'Свиные ребрышки на гриле с зеленью',
          description: 'Ароматные ребрышки с соусом барбекю',
          fullDescription: 'Свиные ребрышки, маринованные в медово-соевом соусе с чесноком и специями, приготовленные на углях до золотистой корочки. Подаются со свежей зеленью и домашним барбекю соусом. Мясо тает во рту и легко отделяется от кости.',
          price: 1600,
          image: '/images/ribs.png',
        },
        {
          id: 7,
          name: 'Креветки по-королевски в лимонном соке',
          description: 'Крупные креветки в лимонном соусе',
          fullDescription: 'Крупные тигровые креветки, обжаренные в сливочно-лимонном соусе с белым вином и чесноком. Украшены свежей петрушкой и подаются с дольками лимона. Нежное мясо креветок в сочетании с цитрусовыми нотами создает изысканный вкус.',
          price: 2700,
          image: '/images/shrimp.png',
        },
        {
          id: 8,
          name: 'Устрицы по рокфеллеровски',
          description: 'Нежные устрицы с шпинатом и сыром',
          fullDescription: 'Нежные устрицы, запеченные с шпинатом, луком и панировочными сухарями по классическому рецепту Рокфеллера. Подаются с лимоном и соусом из белого вина. Идеальное сочетание морской свежести и насыщенного сливочного вкуса.',
          price: 2700,
          image: '/images/oysters.png',
        }
      ],
      selectedProduct: null
    }
  },
  computed: {
    cartItemsCount() {
      return this.itemsCount
    },
    formattedTotal() {
      return this.total.toLocaleString('ru-RU')
    }
  },
  methods: {
    handleAddToCart(product) {
      this.cartStore.addToCart(product)
    },
    openProductModal(product) {
      this.selectedProduct = product
    },
    closeProductModal() {
      this.selectedProduct = null
    },
    handleLogout() {
      this.authStore.logout()
    }
  }
}
</script>

<style scoped>
.products-view {
  height: 100vh;
  background: #161516;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.header {
  background: #161516;
  border-bottom: none;
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  flex-shrink: 0;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  letter-spacing: -0.5px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.cart-info {
  display: flex;
  align-items: center;
}

.cart-link {
  display: flex;
  align-items: center;
  gap: 16px;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s ease;
  padding: 8px 16px;
  border-radius: 8px;
}

.cart-link:hover {
  background: rgba(213, 140, 81, 0.1);
}

.cart-link:hover .cart-icon-wrapper {
  background: #D58C51;
}

.cart-text {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.cart-count {
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
}

.cart-total {
  font-size: 12px;
  color: #ffffff;
  font-weight: 500;
  font-family: 'Montserrat', sans-serif;
}

.cart-icon-wrapper {
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid #ffffff;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.cart-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
  filter: brightness(0) invert(1);
}

.cart-badge {
  position: absolute;
  top: -2px;
  right: -2px;
  background: #D58C51;
  color: #161516;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 10px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Montserrat', sans-serif;
}

.logout-btn {
  background: transparent;
  border: 2px solid #D58C51;
  color: #D58C51;
  padding: 10px 20px;
  border-radius: 0;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s ease;
  font-family: 'Montserrat', sans-serif;
}

.logout-btn:hover {
  background: #D58C51;
  color: #161516;
}

.login-btn {
  background: transparent;
  border: 2px solid #D58C51;
  color: #D58C51;
  padding: 10px 20px;
  border-radius: 0;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s ease;
  font-family: 'Montserrat', sans-serif;
}

.login-btn:hover {
  background: #D58C51;
  color: #161516;
}

.products-container {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 312px);
  gap: 24px;
  justify-content: center;
  align-items: start;
  max-width: 1400px;
  margin: 0 auto;
}

.products-container::-webkit-scrollbar {
  width: 8px;
}

.products-container::-webkit-scrollbar-track {
  background: #2a2a2a;
}

.products-container::-webkit-scrollbar-thumb {
  background: #D58C51;
  border-radius: 4px;
}

.products-container::-webkit-scrollbar-thumb:hover {
  background: #bf7a45;
}

@media (max-width: 1400px) {
  .products-grid {
    grid-template-columns: repeat(3, 312px);
  }
}

@media (max-width: 1100px) {
  .products-grid {
    grid-template-columns: repeat(2, 312px);
  }
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: 312px;
  }
  
  .header-content {
    flex-direction: column;
    gap: 16px;
  }
  
  .header-actions {
    flex-direction: column;
    gap: 12px;
  }
}
</style>