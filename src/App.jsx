import "./App.css";
import Header from "./components/Greeting/Header";
import Container from "./components/Greeting/Container";
import BookOrder from "./components/BookOrder/BookOrder";
import CardsControlled from "./components/Cards/CardsControlled";
import CardsUncontrolled from "./components/Cards/CardsUncontrolled";
import Timer from "./components/Timer/Timer";
import Quotes from "./components/Quotes/Quotes";

const initialCards = [
  { id: 1, title: "Яблоко", description: "Вкусный и полезный фрукт" },
  { id: 2, title: "Банан", description: "Тропический фрукт" },
  { id: 3, title: "Апельсин", description: "Богат витамином C" },
  { id: 4, title: "Клубника", description: "Сладкая ягода" },
  { id: 5, title: "Виноград", description: "Растёт гроздьями" },
  { id: 6, title: "Груша", description: "Сочный фрукт" },
  { id: 7, title: "Арбуз", description: "Большая сладкая ягода" },
  { id: 8, title: "Лимон", description: "Кислый фрукт" },
];

function App() {
  return (
    <>
      <Header />
      <Container />
      <BookOrder />
      <CardsControlled cards={initialCards} />
      <CardsUncontrolled cards={initialCards} />
      <Timer />
      <Quotes />
    </>
  );
}

export default App;
