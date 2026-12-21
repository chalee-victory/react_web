import { memo } from 'react';
import { Link } from 'react-router';
import StatusBadge from './StatusBadge';
import StarRating from './StarRating';

// [보너스] React.memo: props(book) 가 그대로면 다시 그리지 않습니다.
// 필터를 바꿔도 이미 보이던 카드는 리렌더링되지 않습니다.
function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="card book-card">
      <div className="book-card-top">
        <StatusBadge status={book.status} />
        {book.rating > 0 && <StarRating value={book.rating} size="sm" />}
      </div>
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">{book.author}</p>
      {book.review && <p className="book-review-preview">{book.review}</p>}
    </Link>
  );
}

export default memo(BookCard);
