<template>
  <div class="cart-item">
    <div class="item-image">
      <img :src="item.image" :alt="item.name" class="food-image" />
    </div>
    <div class="item-info">
      <h4 class="item-name">{{ item.name }}</h4>
      <span class="item-quantity">Количество: {{ item.quantity }}</span>
    </div>
    <div class="item-controls">
      <span class="item-price">{{ formattedTotalPrice }} ₽</span>
      <button @click="removeItem" class="remove-btn">×</button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  computed: {
    formattedTotalPrice() {
      const totalPrice = this.item.price * this.item.quantity
      return totalPrice.toLocaleString('ru-RU')
    }
  },
  methods: {
    removeItem() {
      this.$emit('remove-item', this.item.id)
    }
  }
}
</script>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  padding: 20px 24px;
  background: #161516;
  transition: background-color 0.2s ease;
  gap: 20px;
  padding-left: 80px;
}

.cart-item:hover {
  background: #1a1a1a;
}

.item-image {
  width: 122px;
  height: 122px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.food-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-left: -40px;
}

.item-name {
  font-size: 18px;
  font-weight: 500;
  margin: 0;
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
  line-height: 1.4;
  text-align: center;
}

.item-quantity {
  font-size: 14px;
  color: #cccccc;
  font-weight: 400;
  font-family: 'Montserrat', sans-serif;
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 24px;
}

.item-price {
  font-size: 18px;
  font-weight: 500;
  color: #D58C51;
  font-family: 'Montserrat', sans-serif;
}

.remove-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: transparent;
  border: 1px solid #D58C51;
  color: #D58C51;
  font-size: 20px;
  font-weight: 300;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  font-family: 'Montserrat', sans-serif;
  padding: 0;
}

.remove-btn:hover {
  background: #D58C51;
  color: #161516;
  transform: scale(1.1);
}

@media (max-width: 768px) {
  .cart-item {
    padding: 16px;
    padding-left: 60px;
    gap: 16px;
  }
  
  .item-info {
    margin-left: -20px;
  }
  
  .item-image {
    width: 80px;
    height: 80px;
  }
  
  .item-name {
    font-size: 16px;
  }
  
  .item-quantity {
    font-size: 12px;
  }
  
  .item-price {
    font-size: 16px;
  }
  
  .remove-btn {
    width: 28px;
    height: 28px;
    font-size: 18px;
  }
}
</style>