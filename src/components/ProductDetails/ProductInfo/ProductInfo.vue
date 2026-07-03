<script setup>
import Button from '@/components/Kit/Button.vue'
import ProductMeta from './ProductMeta.vue'
import ProductDescription from './ProductDescription.vue'
import ProductSizeSelector from './ProductSizeSelector.vue'
import { onUnmounted, ref } from 'vue'

defineProps({
    product: {
        type: Object,
        required: true,
    },
})

// null: по деолту розмір не вибрано - кнопка Add to cart залишається disabled
const selectedSize = ref(null)

const buttonText = ref('Add To Cart')

let resetButtonTimeoutId = null

const addToCart = () => {
    if (!selectedSize.value) return

    buttonText.value = 'Added'

    // Скидаємо попередній таймер, якщо користувач клікнув повторно до закінчення 1.5с
    clearTimeout(resetButtonTimeoutId)

    resetButtonTimeoutId = setTimeout(() => {
        buttonText.value = 'Add To Cart'
    }, 1500)
}

onUnmounted(() => {
    clearTimeout(resetButtonTimeoutId)
})
</script>

<template>
    <section class="product-info" aria-label="Product details">
        <div class="product-info__content">

            <p class="product-info__brand text-xs font-medium">
                {{ product.brand }}
            </p>

            <h1 class="product-info__title text-2xl font-semibold">
                {{ product.title }}
            </h1>

            <ProductMeta
                :old-price="product.oldPrice"
                :current-price="product.price"
                :rating="product.rating"
                :reviews="product.reviews"
            />

            <hr class="product-info__divider">

            <ProductDescription :description="product.description" />

            <ProductSizeSelector v-model="selectedSize" :sizes="product.sizes" />

            <Button
                :text="buttonText"
                :disabled="!selectedSize"
                :title="selectedSize ? '' : 'Select a size'"
                @click="addToCart"
            />

            <a href="#" class="product-info__delivery text-xs font-medium">
                Delivery T&C
            </a>

        </div>
    </section>
</template>

<style scoped lang="scss">
.product-info {
    display: flex;
    align-items: center;
    flex: 1;
    margin-left: 132px;

    @media (max-width: 1280px) {
        margin-left: 48px;
    }

    @media (max-width: 1024px) {
        margin-left: 24px;
    }

    @media (max-width: 768px) {
        margin-top: 56px;
        margin-left: 0;
    }

    &__content {
        display: flex;
        flex-direction: column;
    }

    &__brand {
        margin: 0 0 12px;
        color: #8F8F8F;
    }

    &__title {
        color: #292929;
    }

    &__divider {
        margin: 28px 0;

        border: 0;
        border-top: 1px dashed #d9d9d9;
    }

    &__delivery {
        margin-top: 38px;

        align-self: flex-start;

        color: #7A7A7A;

        text-decoration: underline;
        text-underline-offset: 3px;

        transition: color .25s linear;

        @media (hover: hover) {
            &:hover {
                color: #222;
            }
        }
    }

    @media (max-width: 768px) {
        &__brand {
            margin-bottom: 8px;
        }

        &__divider {
            margin: 24px 0;
        }

        // У макеті Figma посилання Delivery T&C відсутнє на мобільній версії
        &__delivery {
            display: none;
        }
    }
}
</style>
