import Card from "./Card";

function CardList({ cards }) {
  if (cards.length === 0) {
    return <p>Ничего не найдено</p>;
  }

  return (
    <div className="cards">
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
        />
      ))}
    </div>
  );
}

export default CardList;
