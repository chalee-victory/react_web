import BookCard from './BookCard';

export default function BookList({ books }) {
  return (
    <div className="book-grid">
      {books.map((book) => (
        // key 는 배열 index 가 아니라 DB 의 고유 id 를 사용
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
