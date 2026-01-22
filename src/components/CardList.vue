<script setup lang="ts">
import { computed, ref } from 'vue';
import { usePokemonStore } from '@/stores/pokemonStore';
import PokemonCard from './PokemonCard.vue';

const store = usePokemonStore()                             //10. Store(Pinia) - koristenje definiranog store-a

const emit = defineEmits(['select'])                        //9. Emitiranje eventa - definiranje event-a koje komponenta moze emitirat. U liniji :34 se emitira sa vrijednosti id-a

const search = ref<string>('')                              //8. Komponenta sa stanjem - sadrzi dinamicno stanje

const filteredCards = computed (() => {                     //4. Computed property

    if (search.value === ''){
        return store.cards
    }

    return store.cards.filter(card => (card.name).toLowerCase().includes(search.value.toLowerCase()))       //10. Store(Pinia) - dodatno koristenje store-a
})



</script>

<template>
    <label for="search-input">Pretraživanje: </label>
    <input id="search-input" type="text" v-model="search"/>         <!--2. Two-way binding koristeci v-model-->

    <div class="cards-container">
        <PokemonCard
            v-for="card in filteredCards"
            :key="card.id"
            :card="card"
            @click="$emit('select', card.id)"
        />                                                           <!--9. Emitiranje event-a - emitira se 'select' event sa vrijednosti id-a kartice u liniji iznad-->
    </div>
</template>

<style lang="css" scoped>               /*5. Scoped style - definiran samo za ovu komponentu*/
.cards-container{                   
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
}
</style>