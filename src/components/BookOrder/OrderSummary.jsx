function OrderSummary({ booksCount, total }) {
  return (
    <div>
      <h3>Итоги заказа</h3>
      <p>Количество книг: {booksCount}</p>
      <p>Итого: {total} ₽</p>
    </div>
  );
}

export default OrderSummary;
