<template>
  <main class="product leading-normal">

    <ProductGallery :src="product.image" :alt="product.title" />

    <ProductInfo :product="product" />

  </main>
</template>

<script setup>
import hoodieImage from '@/assets/images/premium-cotton-hoodie.jpeg?w=916&format=webp'
import ProductGallery from './components/ProductDetails/ProductGallery.vue';
import ProductInfo from './components/ProductDetails/ProductInfo/ProductInfo.vue';

const product = {
  // Поле brand - розширення об'єкта з ТЗ (у макеті Figma є назва бренду над заголовком)
  brand: 'John Lewis ANYDAY',

  title: 'Premium Cotton Hoodie',
  description: 'Boba etiam ut bulla tea est potus dilectus singulari compositione saporum et textuum, quae in Taiwan annis 1980 orta sunt. Boba refert ad pilas masticas tapiocas in fundo potus inventas, quae typice lacte tea nigro sapiuntur. Boba phaenomenon.',
  price: 119.99,
  oldPrice: 149.99,
  rating: 4.7,
  reviews: 124,
  sizes: ['XS', 'S', 'M', 'L', 'XL'],

  // Локальне зображення замість Unsplash: vite-imagetools ресайзить до 916px (2× від 458px у макеті)
  image: hoodieImage,
}
</script>

<style scoped lang="scss">
.product {
  max-width: 1158px;

  padding: 48px 24px;
  margin: auto;

  position: relative;
  display: flex;

  @media (max-width: 1024px) {
    padding: 40px 20px;
  }

  @media (max-width: 768px) {
    align-items: center;
    flex-direction: column;
  }

  @media (max-width: 420px) {
    padding: 20px;
  }
}
</style>