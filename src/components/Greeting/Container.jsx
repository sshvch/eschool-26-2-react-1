import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";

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
    </div>
  );
}

export default Container;
