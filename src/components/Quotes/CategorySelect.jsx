function CategorySelect({ value, onChange }) {
  return (
    <label>
      Категория:{" "}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Любая</option>
        <option value="wisdom">Мудрость</option>
        <option value="life">Жизнь</option>
        <option value="love">Любовь</option>
        <option value="humor">Юмор</option>
        <option value="success">Успех</option>
        <option value="courage">Смелость</option>
      </select>
    </label>
  );
}

export default CategorySelect;
