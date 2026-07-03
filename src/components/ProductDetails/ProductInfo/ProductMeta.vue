<script setup>
import {
    formatQuantity,
    formatPrice,
    formatRating,
} from '@/utils/formatters.js'
import Star from '../../Icons/Star.vue'

defineProps({
    oldPrice: {
        type: Number,
    },

    currentPrice: {
        type: Number,
        required: true,
    },

    rating: {
        type: Number,
        default: 0,
    },

    // reviews - кількість відгуків (у ТЗ поле reviews, у макеті підпис «Sold»)
    reviews: {
        type: Number,
        default: 0,
    },
})
</script>

<template>
    <div class="product-meta">

        <p class="product-meta__prices" aria-label="Product price">
            <del v-if="oldPrice" class="product-meta__price-old text-sm font-medium">
                {{ formatPrice(oldPrice) }}
            </del>

            <data
                v-if="currentPrice"
                class="product-meta__price-current text-xl font-semibold"
                :value="currentPrice"
            >
                {{ formatPrice(currentPrice) }}
            </data>
        </p>

        <p class="product-meta__stats" aria-label="Sales and rating">
            <span v-if="reviews" class="product-meta__sold text-base leading-tight">
                {{ formatQuantity(reviews) }} Sold
            </span>

            <span v-if="reviews && rating" class="product-meta__dot" aria-hidden="true" />

            <span v-if="rating" class="product-meta__rating text-lg leading-tight font-semibold">
                <Star aria-hidden="true" />
                <strong>{{ formatRating(rating) }}</strong>
            </span>
        </p>

    </div>
</template>

<style scoped lang="scss">
.product-meta {
    margin-top: 20px;
    justify-content: space-between;
    width: 100%;

    &,
    &__prices,
    &__stats,
    &__rating {
        display: flex;
        align-items: center;
    }

    &__price-old {
        margin-right: 16px;
        color: #666666;
        text-decoration: line-through;
    }

    &__price-current {
        color: #141414;
    }

    &__stats {
        color: #666666;
        margin-left: 24px;

        @media (max-width: 768px) {
            margin-left: auto;
        }

        @media (max-width: 420px) {
            margin-left: 0;
        }
    }

    &__dot {
        width: 6px;
        height: 6px;

        margin: 0 14px;

        border-radius: 50%;
        background: #E0E0E0;

        @media (max-width: 420px) {
            margin: 0 4px;
        }
    }

    &__rating {
        svg {
            width: 20px;
            height: 20px;

            margin-right: 8px;

            flex-shrink: 0;

            @media (max-width: 420px) {
                width: 18px;
                height: 18px;

                margin-right: 4px;
            }
        }

        strong {
            color: #141414;
        }
    }

    @media (max-width: 768px) {
        margin-top: 22px;
    }
}
</style>
