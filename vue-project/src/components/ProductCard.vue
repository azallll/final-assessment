<template>
  <div class="product-card" @click="openModal">
    <div class="product-image">
      <img :src="product.image" :alt="product.name" />
    </div>
    <div class="product-content">
      <h3 class="product-title">{{ product.name }}</h3>
      <p class="product-description">{{ product.description }}</p>
      <div class="product-footer">
        <span class="product-price">{{ formattedPrice }} ₽</span>
        <button @click.stop="addToCart" class="add-to-cart-btn">
          <span>+</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  computed: {
    formattedPrice() {
      return this.product.price.toLocaleString('ru-RU')
    }
  },
  methods: {
    addToCart() {
      this.$emit('add-to-cart', this.product)
    },
    openModal() {
      this.$emit('open-modal', this.product)
    }
  }
}
</script>

<style scoped>
.product-card {
  background: #161516;
  border-radius: 0;
  overflow: hidden;
  border: 1px solid #D58C51;
  transition: all 0.3s ease;
  width: 312px;
  height: 552px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 20px rgba(213, 140, 81, 0.3);
}

.product-card:hover .product-title,
.product-card:hover .product-description,
.product-card:hover .product-price {
  color: #D58C51;
}

.product-image {
  width: 100%;
  height: 240px;
  overflow: hidden;
  background: #161516;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  padding: 16px;
}

.product-content {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #161516;
}

.product-title {
  font-size: 16px;
  font-weight: 500;
  margin: 0;
  color: #ffffff;
  line-height: 1.4;
  font-family: 'Montserrat', sans-serif;
  transition: color 0.3s ease;
}

.product-description {
  font-size: 14px;
  color: #cccccc;
  line-height: 1.4;
  margin: 0;
  flex: 1;
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  transition: color 0.3s ease;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.product-price {
  font-size: 18px;
  font-weight: 500;
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
  transition: color 0.3s ease;
}

.add-to-cart-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: transparent;
  border: 1px solid #ffffff;
  color: #ffffff;
  font-size: 18px;
  font-weight: 300;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  font-family: 'Montserrat', sans-serif;
}

.add-to-cart-btn:hover {
  background: #D58C51;
  border-color: #D58C51;
  transform: scale(1.05);
}
</style>