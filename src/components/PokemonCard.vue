<script setup lang="ts">
defineProps<{                               //8. Komponenta bez stanja - koristi samo props
    card: Card
}>();
</script>

<template>
    <div class="card-container"
        v-if="card !== undefined">

        <img :src="card.image"/>

        <div>
            <p>Set: {{ card.set}}</p>       <!--1. Interpolation-->
            <p>Ime: {{ card.name}}</p>      <!--                -->
        </div>
    </div>
</template>

<style lang="css" scoped>

.card-container{
    display: flex;
    flex-direction: column;
}

.card-container > img {
    max-height: 50vh;
    width: fit-content;
    height: fit-content;
    object-fit: contain;
}
</style>