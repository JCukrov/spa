<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { fetchFromMockAPI } from '@/api/api';
import { usePokemonStore } from '@/stores/pokemonStore';
import CardList from '@/components/CardList.vue';

const store = usePokemonStore()
const router = useRouter()                      //7. Routing - koristenje router-a u komponenti

function showCardDetails(id: string){           //3. Methods - primjer barem jedne metode za handle-anje emit-a
    router.push(`/card/${id}`)                  //7. Routing - rediractanje korisnika na drugu podstranicu
}

onMounted(async() => {                          //6. Lifecycle hook - reagira na mount komponente
    store.setCards(await fetchFromMockAPI())    //11. Async data - asinkroni dohvat iz mock baze podataka
})
</script>

<template>
    <h1>Home</h1>

    <CardList @select="showCardDetails"/>       <!--9. Emitiranje event-a - definiranje funkcije poziva kada se detektira emit-->
</template>