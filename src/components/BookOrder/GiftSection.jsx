
function GiftSection({ isGift, giftNote, onChange }) {
  return (
    <div>
      <h3>Подарок</h3>
      <label>
        <input
          type="checkbox"
          checked={isGift}
          onChange={(event) => onChange({ isGift: event.target.checked })}
        />
        Это подарок
      </label>
      {isGift && (
        <label>
          Подпись на открытке:
          <textarea
            value={giftNote}
            onChange={(event) => onChange({ giftNote: event.target.value })}
          />
        </label>
      )}
    </div>
  );
}

export default GiftSection;
