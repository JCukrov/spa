<script setup lang="ts">
import { fetchFromMockAPI } from '@/api/api';
import PokemonCard from '@/components/PokemonCard.vue';
import { usePokemonStore } from '@/stores/pokemonStore';
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()

const store = usePokemonStore()

if (store.cards.length === 0){
    fetchFromMockAPI().then(data => store.setCards(data))
}

const card = computed(() => {                                                       //4. Computed property
    return store.cards.find(card => card.id === route.params.id) as Card
})

</script>

<template>
    <h1 v-if="card !== undefined">{{ card.id }}</h1>
    <PokemonCard :card="card"/>
</template>