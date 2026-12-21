// 독서 기록 데이터와 관련된 상수/유틸 함수 (React 와 무관한 순수 함수)

export const STATUS_OPTIONS = [
  { value: 'want', label: '읽고 싶음' },
  { value: 'reading', label: '읽는 중' },
  { value: 'done', label: '완독' },
];

export const STATUS_LABEL = Object.fromEntries(
  STATUS_OPTIONS.map((o) => [o.value, o.label]),
);

export const EMPTY_BOOK = {
  title: '',
  author: '',
  status: 'want',
  rating: 0,
  review: '',
  finished_at: '',
};

export const REVIEW_MAX = 1000;

// 폼 값 검증: 에러가 있는 필드만 { 필드명: 메시지 } 로 돌려줍니다.
export function validateBook(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = '책 제목을 입력하세요.';
  if (!values.author.trim()) errors.author = '저자를 입력하세요.';
  if (values.review.length > REVIEW_MAX) {
    errors.review = `감상은 ${REVIEW_MAX}자 이하로 작성하세요.`;
  }
  if (values.status === 'done' && !values.finished_at) {
    errors.finished_at = '완독한 책은 완독일을 입력하세요.';
  }
  return errors;
}

// 폼 값 → DB 에 저장할 값으로 정리
export function toBookPayload(values) {
  return {
    title: values.title.trim(),
    author: values.author.trim(),
    status: values.status,
    rating: Number(values.rating) || 0,
    review: values.review.trim(),
    finished_at: values.status === 'done' ? values.finished_at || null : null,
  };
}

// DB 에서 받은 책 → 폼 초기값
export function toFormValues(book) {
  return {
    ...EMPTY_BOOK,
    ...book,
    review: book.review ?? '',
    finished_at: book.finished_at ?? '',
  };
}

export function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('ko-KR');
}
