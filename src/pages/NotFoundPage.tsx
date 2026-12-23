import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold">Không tìm thấy trang này</h1>
      <p className="mt-2">
        Địa chỉ có thể bị gõ sai. Về{' '}
        <Link to="/" className="text-accent underline">
          trang chủ
        </Link>{' '}
        hoặc mở{' '}
        <Link to="/danh-muc" className="text-accent underline">
          Danh mục
        </Link>
        .
      </p>
    </div>
  );
}
