import { defineStore } from 'pinia'

export const usePokemonStore = defineStore('pokemon', {               //10. Store(Pinia) - definira dinamicke komponente unutar "state" i akcije nad njima u "actions"
  state: () => ({
    cards: [] as Card[]
  }),

  actions: {
    setCards(cards: Card[]) {
      this.cards = cards
    }
  }

})
