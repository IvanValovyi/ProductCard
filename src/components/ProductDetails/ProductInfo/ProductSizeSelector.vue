<script setup>
defineProps({
    sizes: {
        type: Array,
        required: true,
    },

    modelValue: {
        type: String,
        default: null,
    },
})

const emit = defineEmits(['update:modelValue'])

const selectSize = (size) => {
    emit('update:modelValue', size)
}
</script>

<template>
    <div class="product-sizes">
        <p id="size-label" class="product-sizes__title">
            Size:
            <span>{{ modelValue ?? '-' }}</span>
        </p>

        <div
            class="product-sizes__list"
            role="radiogroup"
            aria-labelledby="size-label"
        >
            <button
                v-for="size in sizes"
                :key="size"
                type="button"
                class="product-size font-semibold"
                :class="{ 'product-size--active': modelValue === size }"
                role="radio"
                :aria-checked="modelValue === size"
                @click="selectSize(size)"
            >
                {{ size }}
            </button>
        </div>
    </div>
</template>

<style scoped lang="scss">
.product-sizes {
    margin-top: 40px;
    border: 0;
    padding: 0;

    &__title {
        font-size: 20px;
        color: #8F8F8F;

        span {
            color: #292929;
        }
    }

    &__list {
        margin-top: 18px;

        display: flex;
        flex-wrap: wrap;
        gap: 14px;
    }

    @media (max-width: 768px) {
        margin-top: 36px;

        &__list {
            gap: 12px;
        }
    }

    .product-size {
        width: 75px;
        height: 40px;

        border: 1px solid #E6E6E6;
        border-radius: 8px;

        background-color: #f5f5f500;
        color: #525252;

        font-size: 20px;

        cursor: pointer;

        transition:
            color .25s linear,
            border-color .25s linear,
            background-color .25s linear;

        @media (hover: hover) {
            &:hover {
                background-color: #F5F5F5;
            }
        }

        &--active {
            border-color: #333333;
            background-color: #EBEBEB;
            color: #141414;

            pointer-events: none;
        }

        @media (max-width: 768px) {
            flex-basis: calc(25% - 9px);
        }
    }
}
</style>
