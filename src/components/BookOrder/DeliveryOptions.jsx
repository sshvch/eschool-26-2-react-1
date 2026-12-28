function DeliveryOptions({ delivery, onChange }) {
  return (
    <div>
      <h3>Способ доставки</h3>

      <select
        value={delivery.method}
        onChange={(event) => onChange({ method: event.target.value })}
      >
        <option value="pickup">Самовывоз</option>
        <option value="courier">Курьер</option>
      </select>

      {delivery.method === "courier" && (
        <>
          <label>
            Адрес доставки:
            <input
              value={delivery.address}
              onChange={(event) => onChange({ address: event.target.value })}
            />
          </label>

          <label>
            <input
              type="checkbox"
              checked={delivery.giftWrap}
              onChange={(event) => onChange({ giftWrap: event.target.checked })}
            />
            Подарочная упаковка (+100 ₽)
          </label>
        </>
      )}
      {delivery.method === "pickup" && (
        <label>
          Пункт выдачи:
          <select
            value={delivery.point}
            onChange={(event) => onChange({ point: event.target.value })}
          >
            <option value="">Выберите адрес</option>
            <option value="Ленина, 10">Ленина, 10</option>
            <option value="Республики, 20">Республики, 20</option>
            <option value="Мира, 15">Мира, 15</option>
          </select>
        </label>
      )}
    </div>
  );
}

export default DeliveryOptions;
