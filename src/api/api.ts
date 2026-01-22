export function fetchFromMockAPI(){                                     //11. Async data - definirana mock baza podataka koja nakon 1 sekunde vraca Object
    return new Promise<Card[]>(resolve => {
        setTimeout(() => {
            resolve([
                {
                    id: "swsh3-136",
                    name: "Furret",
                    set: "Darkness Ablaze",
                    image: "https://images.pokemontcg.io/swsh3/136.png"

                },
                {
                    id: "sv06-198",
                    name: "Greninja ex",
                    set: "Twilight Masquerade",
                    image: "https://images.pokemontcg.io/sv6/198.png"
                },
                {
                    id: "sv09-120",
                    name: "Dunsparce",
                    set: "Journey Together",
                    image: "https://images.pokemontcg.io/sv9/120.png"
                }
            ])
        }, 1000)
    })
}