import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";
import Card from "../Cards/Card";

const cards = [
  {
    id: 1,
    title: "Яблоко",
    description: "Вкусный и полезный фрукт",
    backgroundColor: "lightgreen",
    children: <button>Подробнее</button>,
  },
  {
    id: 2,
    title: "Банан",
    description: "Тропический фрукт",
    backgroundColor: "lightyellow",
    children: <input placeholder="Количество" />,
  },
  {
    id: 3,
    title: "Апельсин",
    description: "Богат витамином C",
    backgroundColor: "orange",
    children: <strong>Скидка 20%</strong>,
  },
  {
    id: 4,
    title: "Клубника",
    description: "Сладкая ягода",
    backgroundColor: "lightpink",
    children: <p>В наличии</p>,
  },
  {
    id: 5,
    title: "Виноград",
    description: "Растёт гроздьями",
    backgroundColor: "plum",
    children: <button>Купить</button>,
  },
  {
    id: 6,
    title: "Груша",
    description: "Сочный фрукт",
    backgroundColor: "lightblue",
  },
];

const names = ["Кирилл", "Иван", "Антон", "Максим", "Алексей"];

function getRandomName(list) {
  const index = Math.floor(Math.random() * list.length);
  return list[index];
}

function Container() {
  const [name, setName] = useState(() => getRandomName(names));
  const [isChanged, setIsChanged] = useState(false);

  function handleNameChange() {
    const otherNames = names.filter((item) => item !== name);
    setName(getRandomName(otherNames));
    setIsChanged(true);
  }

  return (
    <div>
      <Greeting name={name} isChanged={isChanged} />
      <NameChangeButton onNameChange={handleNameChange} />
      <div className="cards">
        {cards.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            backgroundColor={card.backgroundColor}
          >
            {card.children}
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Container;
