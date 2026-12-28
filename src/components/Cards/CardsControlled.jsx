import { useState, useRef } from "react";
import CardList from "./CardList";

function CardsControlled({ cards }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const search = query.toLowerCase();
  const filteredCards = cards.filter((card) => {
    return card.title.toLowerCase().includes(search) ||
      card.description.toLowerCase().includes(search);
  });

  function clearSearch() {
    setQuery("");
    inputRef.current.focus();
  }

  return (
    <section>
      <h2>Контролируемый поиск</h2>
      <input
        ref={inputRef}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Поиск карточек"
      />
      <button onClick={clearSearch}>Очистить</button>
      <CardList cards={filteredCards} />
    </section>
  );
}

export default CardsControlled;
