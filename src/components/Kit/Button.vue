<script setup>
defineProps({
    text: {
        type: String,
        required: true,
    },

    disabled: {
        type: Boolean,
        default: false,
    },

    // Підказка для disabled-стану
    title: {
        type: String,
        default: '',
    },
})

const emit = defineEmits(['click'])

const handleClick = (event) => {
    emit('click', event)
}
</script>

<template>
    <button
        type="button"
        class="base-button text-base font-semibold"
        :disabled="disabled"
        :title="title"
        @click="handleClick"
    >
        {{ text }}
    </button>
</template>

<style scoped lang="scss">
.base-button {
    margin-top: 56px;

    display: inline-flex;
    align-items: center;
    justify-content: center;

    width: 100%;
    max-width: 296px;
    height: 58px;

    border: 0;
    outline: none;
    border-radius: 8px;

    background: #141414;
    color: #FFFFFF;

    cursor: pointer;

    transition:
        background-color .25s linear,
        border-radius .2s linear;


    @media (hover: hover) {
        &:not(:disabled):hover {
            background: #2b2b2b;
            border-radius: 0;
        }

        &:not(:disabled):active {
            background: #3c3c3c;
            border-radius: 12px;
        }
    }

    &:disabled {
        opacity: .5;
        cursor: not-allowed;
    }

    @media (max-width: 768px) {
        margin-top: 48px;

        max-width: none;
        height: 56px;
    }
}
</style>
