import { useState } from "react";
import BookCard from "./BookCard";
import DeliveryOptions from "./DeliveryOptions";
import GiftSection from "./GiftSection";
import OrderSummary from "./OrderSummary";

const initialBooks = [
  {
    id: 1,
    title: "Дюна",
    author: "Фрэнк Герберт",
    price: 900,
    qty: 0,
    type: "paper",
    cover: "soft",
  },
  {
    id: 2,
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    price: 400,
    qty: 0,
    type: "ebook",
    cover: "soft",
  },
  {
    id: 3,
    title: "Атомные привычки",
    author: "Джеймс Клир",
    price: 650,
    qty: 0,
    type: "paper",
    cover: "soft",
  },
];

const initialDelivery = {
  method: "pickup",
  address: "",
  giftWrap: false,
  point: "",
};

function BookOrder() {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState(initialDelivery);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [sent, setSent] = useState(false);

  function updateBook(id, patch) {
    const updatedBooks = books.map((book) => {
      if (book.id === id) {
        return { ...book, ...patch };
      } else {
        return book;
      }
    });
    setBooks(updatedBooks);
    setSent(false);
  }

  function updateDelivery(patch) {
    setDelivery({ ...delivery, ...patch });
    setSent(false);
  }

  function updateGift(patch) {
    if (patch.isGift !== undefined) {
      setIsGift(patch.isGift);
    }
    if (patch.giftNote !== undefined) {
      setGiftNote(patch.giftNote);
    }
    setSent(false);
  }

  function resetOrder() {
    setBooks(initialBooks);
    setDelivery(initialDelivery);
    setIsGift(false);
    setGiftNote("");
    setSent(false);
  }

  let booksCount = 0;
  let total = 0;
  const selectedBooks = [];

  for (const book of books) {
    booksCount += book.qty;
    let price = book.price;

    if (book.type === "paper" && book.cover === "hard") {
      price += 200;
    }

    total += book.qty * price;

    if (book.qty > 0) {
      const selectedBook = {
        title: book.title,
        author: book.author,
        qty: book.qty,
        type: book.type,
      };
      if (book.type === "paper") {
        selectedBook.cover = book.cover;
      }
      selectedBooks.push(selectedBook);
    }
  }

  if (delivery.method === "courier" && delivery.giftWrap) {
    total += 100;
  }

  const order = {
    books: selectedBooks,
    delivery: { method: delivery.method },
    isGift,
    booksCount,
    total,
  };

  if (delivery.method === "courier") {
    order.delivery.address = delivery.address;
    order.delivery.giftWrap = delivery.giftWrap;
  } else {
    order.delivery.point = delivery.point;
  }

  if (isGift) {
    order.giftNote = giftNote;
  }

  return (
    <div>
      <h2>Заказ книг</h2>
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onChange={(patch) => updateBook(book.id, patch)}
        />
      ))}
      <DeliveryOptions delivery={delivery} onChange={updateDelivery} />
      <GiftSection isGift={isGift} giftNote={giftNote} onChange={updateGift} />
      <OrderSummary booksCount={booksCount} total={total} />

      <button type="button" disabled={booksCount === 0} onClick={() => setSent(true)}>
        Оформить заказ
      </button>
      <button type="button" onClick={resetOrder}>Сбросить</button>

      {sent && (
        <div>
          <h3>Заказ оформлен!</h3>
          <pre>{JSON.stringify(order, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default BookOrder;
