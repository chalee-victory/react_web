import { useState } from 'react';
import Input from './Input';
import Textarea from './Textarea';
import Select from './Select';
import StarRating from './StarRating';
import FormField from './FormField';
import Button from './Button';
import BookCard from './BookCard';
import { EMPTY_BOOK, REVIEW_MAX, STATUS_OPTIONS, toBookPayload, validateBook } from '../lib/bookUtils';

// 등록/수정이 함께 쓰는 폼 컴포넌트
// - initialValues: 수정이면 기존 책 데이터, 등록이면 빈 값
// - onSubmit(payload): 실제 저장은 부모(페이지)가 담당 → "상태 끌어올리기 + 콜백 props" 패턴
export default function BookForm({ initialValues = EMPTY_BOOK, onSubmit, onCancel, submitLabel = '저장' }) {
  const [values, setValues] = useState(initialValues); // 폼 입력 상태 (controlled)
  const [errors, setErrors] = useState({}); // 필드별 에러 메시지
  const [submitting, setSubmitting] = useState(false); // 제출 중 여부
  const [submitError, setSubmitError] = useState(null); // 서버 요청 실패 메시지

  // 입력 이벤트 → state 변경 → 리렌더링 (미리보기, 글자 수가 즉시 바뀜)
  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined })); // 고치면 에러 지우기
  }

  async function handleSubmit(e) {
    e.preventDefault(); // 안 하면 브라우저가 페이지 전체를 새로고침함

    const nextErrors = validateBook(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return; // 검증 실패 → 제출 안 함

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(toBookPayload(values));
      // 성공하면 부모가 페이지를 이동시키므로 여기서는 할 일 없음
    } catch (err) {
      setSubmitError(err.message || '저장에 실패했습니다.');
      setSubmitting(false);
    }
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <div className="form-layout">
      <form className="card form" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <div className="alert alert-error" role="alert">
            저장에 실패했습니다: {submitError}
          </div>
        )}
        {hasErrors && (
          <div className="alert alert-warning">입력 내용을 확인해 주세요.</div>
        )}

        <Input label="책 제목" name="title" value={values.title} onChange={handleChange} error={errors.title} required placeholder="예: 클린 코드" />
        <Input label="저자" name="author" value={values.author} onChange={handleChange} error={errors.author} required placeholder="예: 로버트 C. 마틴" />
        <Select label="읽기 상태" name="status" value={values.status} onChange={handleChange} options={STATUS_OPTIONS} />

        {/* 조건부 렌더링: 상태가 '완독'일 때만 완독일 입력칸이 나타남 */}
        {values.status === 'done' && (
          <Input label="완독일" name="finished_at" type="date" value={values.finished_at} onChange={handleChange} error={errors.finished_at} required />
        )}

        <FormField label="별점">
          <StarRating
            value={Number(values.rating)}
            onChange={(rating) => setValues((prev) => ({ ...prev, rating }))}
          />
        </FormField>

        <Textarea label="감상" name="review" value={values.review} onChange={handleChange} error={errors.review} maxLength={REVIEW_MAX} placeholder="인상 깊었던 내용을 적어보세요." />

        <div className="form-actions">
          {onCancel && (
            <Button variant="secondary" onClick={onCancel} disabled={submitting}>취소</Button>
          )}
          <Button type="submit" loading={submitting} loadingText="저장 중…">{submitLabel}</Button>
        </div>
      </form>

      {/* 입력값이 바뀔 때마다 카드 미리보기가 즉시 바뀜 */}
      <aside className="preview">
        <p className="preview-label">카드 미리보기</p>
        <BookCard
          book={{
            id: 'preview',
            title: values.title || '책 제목',
            author: values.author || '저자',
            status: values.status,
            rating: Number(values.rating),
            review: values.review,
          }}
        />
      </aside>
    </div>
  );
}
