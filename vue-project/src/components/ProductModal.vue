<template>
  <div class="modal-overlay">
    <div class="modal-header">
      <button class="back-btn" @click="closeModal">
        <div class="back-icon">←</div>
      </button>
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
    </div>
    <div class="modal-content">
      <div class="modal-image">
        <img :src="product.image" :alt="product.name" />
      </div>
      <div class="modal-info">
        <h2 class="modal-title">{{ product.name }}</h2>
        <p class="modal-description">{{ product.fullDescription }}</p>
        <div class="modal-footer">
          <span class="modal-price">{{ formattedPrice }} ₽</span>
          <button class="add-to-cart-btn" @click="addToCart">В корзину</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useCartStore } from '@/stores/cart'
import { mapState } from 'pinia'

export default {
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  computed: {
    ...mapState(useCartStore, ['itemsCount', 'total']),
    cartItemsCount() {
      return this.itemsCount
    },
    formattedTotal() {
      return this.total.toLocaleString('ru-RU')
    },
    formattedPrice() {
      return this.product.price.toLocaleString('ru-RU')
    }
  },
  methods: {
    closeModal() {
      this.$emit('close')
    },
    addToCart() {
      this.$emit('add-to-cart', this.product)
      this.closeModal()
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #161516 url('/images/image.png') no-repeat center center;
  background-size: cover;
  z-index: 1000;
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
}

.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid #D58C51;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-btn:hover {
  background: #D58C51;
  border-color: #161516;
}

.back-icon {
  color: #D58C51;
  font-size: 18px;
  font-weight: 600;
  transition: color 0.2s ease;
}

.back-btn:hover .back-icon {
  color: #161516;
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

.modal-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40px 80px;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

.modal-image {
  width: 500px;
  height: 500px;
  flex-shrink: 0;
  margin-right: 80px;
}

.modal-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.modal-info {
  flex: 1;
  max-width: 500px;
  margin-left: auto;
}

.modal-title {
  font-size: 32px;
  font-weight: 600;
  color: #D58C51;
  margin: 0 0 24px 0;
  font-family: 'Montserrat', sans-serif;
}

.modal-description {
  font-size: 18px;
  color: #cccccc;
  line-height: 1.6;
  margin: 0 0 40px 0;
  font-family: 'Montserrat', sans-serif;
}

.modal-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-price {
  font-size: 24px;
  font-weight: 500;
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
}

.add-to-cart-btn {
  background: #D58C51;
  color: #161516;
  border: 1px solid #D58C51;
  padding: 16px 32px;
  border-radius: 0;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
  transition: all 0.2s ease;
}

.add-to-cart-btn:hover {
  background: transparent;
  color: #D58C51;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(213, 140, 81, 0.3);
}

@media (max-width: 768px) {
  .modal-content {
    flex-direction: column;
    padding: 20px;
    gap: 30px;
  }
  
  .modal-image {
    width: 300px;
    height: 300px;
    margin-right: 0;
  }
  
  .modal-info {
    margin-left: 0;
    max-width: 100%;
  }
  
  .modal-title {
    font-size: 24px;
  }
  
  .modal-description {
    font-size: 16px;
  }
  
  .modal-price {
    font-size: 20px;
  }
  
  .add-to-cart-btn {
    padding: 12px 24px;
    font-size: 16px;
  }
}
</style>