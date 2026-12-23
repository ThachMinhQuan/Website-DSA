// Sinh TIEN_DO.md từ danh mục và danh sách bài đã soạn. Chạy: npm run tien-do
import { writeFileSync } from 'node:fs';
import { GROUPS, LEVELS, TOPICS } from '../src/data/catalog.ts';
import { LESSONS } from '../src/lessons/registry.ts';

const done = TOPICS.filter((t) => t.code in LESSONS).length;
const lines: string[] = [
  '# Tiến độ soạn bài',
  '',
  `Đã soạn ${done}/${TOPICS.length} bài. Tệp này sinh tự động bằng \`npm run tien-do\`; đừng sửa tay.`,
  '',
  'Một bài chỉ được đánh dấu "Xong" khi có đủ 12 mục, `npm run verify` đạt và đã xem trên điện thoại.',
  '',
];
for (const g of GROUPS) {
  const items = TOPICS.filter((t) => t.group === g.id);
  const n = items.filter((t) => t.code in LESSONS).length;
  lines.push(`## ${g.id}. ${g.name} (${n}/${items.length})`, '', '| Mã | Bài | Mức | Trạng thái |', '|---|---|---|---|');
  for (const t of items) {
    const ioi = t.outsideIOI === true ? ' (ngoài IOI)' : typeof t.outsideIOI === 'string' ? ` (${t.outsideIOI}: ngoài IOI)` : '';
    lines.push(`| ${t.code} | ${t.title}${ioi} | ${t.level}. ${LEVELS[t.level]} | ${t.code in LESSONS ? 'Xong' : 'Đang soạn'} |`);
  }
  lines.push('');
}
writeFileSync('TIEN_DO.md', lines.join('\n'), 'utf8');
console.log(`TIEN_DO.md: ${done}/${TOPICS.length} bài xong.`);
