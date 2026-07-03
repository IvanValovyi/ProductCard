<script setup>
defineProps({
    src: {
        type: String,
        required: true,
    },

    alt: {
        type: String,
        required: true,
    },
})
</script>

<template>
    <figure class="product-gallery">
        <!-- fetchpriority="high" - ставимо завантаження у високий пріоритет для покращення LCP -->
        <img
            class="product-gallery__image"
            :src="src"
            :alt="alt"
            width="458"
            height="610"
            fetchpriority="high"
        >
    </figure>
</template>

<style scoped lang="scss">
.product-gallery {
    flex: 1;
    height: 100%;
    max-width: 458px;

    // Sticky тримає фото видимим при скролі опису на десктопі; на мобілці вимикається
    position: sticky;
    top: 48px;

    &__image {
        width: 100%;
        max-height: calc(100dvh - 96px);
        aspect-ratio: 458 / 610;

        border-radius: 12px;

        object-fit: cover;
        object-position: center;
    }

    @media (max-width: 1024px) {
        top: 40px;

        &__image {
            max-height: calc(100dvh - 80px);
        }
    }

    @media (max-width: 768px) {
        position: static;
        max-width: 100%;

        &__image {
            max-height: 70dvh;
        }
    }

    @media (max-width: 420px) {
        &__image {
            max-height: 372px;
        }
    }
}
</style>
