import { useEffect, useState } from "react";
import QuoteCard from "./QuoteCard";
import CategorySelect from "./CategorySelect";

function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("loading");
  const [requestId, setRequestId] = useState(0);

  function requestQuote(nextCategory) {
    setStatus("loading");
    setCategory(nextCategory);
    setRequestId((prev) => prev + 1);
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadQuote() {
      let url = "/api/randomquotes";
      if (requestId === 0) {
        url = "/api/quoteoftheday";
      } else if (category) {
        url += "?categories=" + category;
      }

      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Ошибка запроса");

        const data = await response.json();
        if (controller.signal.aborted) return;
        if (!data[0]?.quote) throw new Error("Нет цитаты");

        setQuote(data[0]);
        setStatus("ready");
      } catch (error) {
        if (error.name === "AbortError" || controller.signal.aborted) return;
        setStatus("error");
      }
    }

    loadQuote();
    return () => controller.abort();
  }, [category, requestId]);

  return (
    <section>
      <h2>Цитаты</h2>
      <CategorySelect value={category} onChange={requestQuote} />
      {status === "loading" && <p>Загрузка...</p>}
      {status === "error" && <p>Не удалось загрузить цитату.</p>}
      {status === "ready" && <QuoteCard quote={quote} />}
      <button onClick={() => requestQuote("")}>Получить случайную цитату</button>
    </section>
  );
}

export default Quotes;
