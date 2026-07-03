<script setup>
defineProps({
    // Заголовок секції опису: у макеті - «Description:»
    title: {
        type: String,
        default: 'Description:',
    },
    description: {
        type: String,
        required: true,
    },
})
</script>

<template>
    <section class="product-description">

        <h2 class="product-description__title text-base font-bold">
            {{ title }}
        </h2>

        <p class="product-description__text text-xs leading-relaxed font-normal">
            {{ description }}
        </p>

    </section>
</template>

<style scoped lang="scss">
.product-description {
    &__title {
        color: #292929;
    }

    &__text {
        margin-top: 10px;
        color: #666666;
    }
}
</style>