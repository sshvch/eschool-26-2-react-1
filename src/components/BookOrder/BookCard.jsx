function BookCard({ book, onChange }) {
  return (
    <div>
      <h3>{book.title}</h3>
      <p>Автор: {book.author}</p>
      <p>Цена: {book.price} ₽</p>
      <div>
        Количество:
        <button
          type="button"
          disabled={book.qty === 0}
          onClick={() => onChange({ qty: book.qty - 1 })}
        >
          −
        </button>
        <span> {book.qty} </span>
        <button type="button" onClick={() => onChange({ qty: book.qty + 1 })}>
          +
        </button>
      </div>

      <label>
        Тип книги:
        <select
          value={book.type}
          onChange={(event) => onChange({ type: event.target.value })}
        >
          <option value="paper">Бумажная</option>
          <option value="ebook">Электронная</option>
        </select>
      </label>

      {book.type === "paper" && (
        <label>
          Обложка:
          <select
            value={book.cover}
            onChange={(event) => onChange({ cover: event.target.value })}
          >
            <option value="soft">Мягкая</option>
            <option value="hard">Твёрдая (+200 ₽)</option>
          </select>
        </label>
      )}
    </div>
  );
}

export default BookCard;
