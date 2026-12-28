function QuoteCard({ quote }) {
  return (
    <blockquote>
      <p>«{quote.quote}»</p>
      <footer>— {quote.author}</footer>
    </blockquote>
  );
}

export default QuoteCard;
