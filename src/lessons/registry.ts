import type { LessonDef, LessonMeta } from './types';
import { meta as a1 } from './a1-do-phuc-tap/meta';
import { meta as a2 } from './a2-doi-co-so/meta';
import { meta as a3 } from './a3-kiem-tra-nguyen-to/meta';
import { meta as a4 } from './a4-sang-eratosthenes/meta';
import { meta as a5 } from './a5-sang-doan/meta';
import { meta as a6 } from './a6-phan-tich-thua-so/meta';
import { meta as a7 } from './a7-ucln-euclid/meta';
import { meta as a8 } from './a8-euclid-mo-rong/meta';
import { meta as a9 } from './a9-luy-thua-nhanh/meta';
import { meta as a10 } from './a10-ham-phi-so-uoc/meta';
import { meta as a11 } from './a11-so-nguyen-lon/meta';
import { meta as a12 } from './a12-thao-tac-bit/meta';
import { meta as a13 } from './a13-to-hop-pascal/meta';
import { meta as a14 } from './a14-bao-ham-loai-tru/meta';
import { meta as a15 } from './a15-catalan-chia-keo/meta';
import { meta as a16 } from './a16-thang-du-trung-hoa/meta';
import { meta as a17 } from './a17-luy-thua-ma-tran/meta';
import { meta as a18 } from './a18-miller-rabin-pollard-rho/meta';
import { meta as a19 } from './a19-tro-choi-nim-grundy/meta';
import { meta as b1 } from './b1-sap-xep-co-ban/meta';
import { meta as b2 } from './b2-sap-xep-tron/meta';
import { meta as b3 } from './b3-sap-xep-nhanh/meta';
import { meta as b4 } from './b4-sap-xep-vun-dong/meta';
import { meta as b5 } from './b5-dem-phan-phoi-co-so/meta';
import { meta as b6 } from './b6-tim-kiem-nhi-phan/meta';
import { meta as b7 } from './b7-nhi-phan-theo-dap-an/meta';
import { meta as b8 } from './b8-tim-kiem-tam-phan/meta';
import { meta as b9 } from './b9-mang-cong-don/meta';
import { meta as b10 } from './b10-mang-hieu/meta';
import { meta as b11 } from './b11-hai-con-tro/meta';
import { meta as b12 } from './b12-nen-toa-do/meta';
import { meta as b13 } from './b13-bang-bam/meta';
import { meta as b14 } from './b14-gap-nhau-o-giua/meta';
import { meta as b15 } from './b15-chia-can/meta';
import { meta as b16 } from './b16-thuat-toan-mo/meta';
import { meta as b17 } from './b17-nhi-phan-song-song/meta';
import { meta as c1 } from './c1-de-quy/meta';
import { meta as c2 } from './c2-thap-ha-noi/meta';
import { meta as c3 } from './c3-sinh-nhi-phan/meta';
import { meta as c4 } from './c4-sinh-hoan-vi/meta';
import { meta as c5 } from './c5-to-hop-chinh-hop/meta';
import { meta as c6 } from './c6-n-quan-hau/meta';
import { meta as c7 } from './c7-ma-di-tuan/meta';
import { meta as c8 } from './c8-sudoku/meta';
import { meta as c9 } from './c9-nhanh-can/meta';
import { meta as c10 } from './c10-chia-de-tri-doan-con/meta';
import { meta as c11 } from './c11-karatsuba/meta';
import { meta as c12 } from './c12-cdq/meta';
import { meta as c13 } from './c13-tim-kiem-cuc-bo/meta';
import { meta as d1 } from './d1-chon-hoat-dong/meta';
import { meta as d2 } from './d2-xep-phong/meta';
import { meta as d3 } from './d3-doi-tien/meta';
import { meta as d4 } from './d4-cai-tui-phan-so/meta';
import { meta as d5 } from './d5-lap-lich-han-chot/meta';
import { meta as d6 } from './d6-ghep-so-lon-nhat/meta';
import { meta as d7 } from './d7-johnson-hai-may/meta';
import { meta as d8 } from './d8-huffman/meta';
import { meta as d9 } from './d9-tham-lam-hoan-tac/meta';
import { meta as e1 } from './e1-nho-hoa-lap-bang/meta';
import { meta as e2 } from './e2-duong-di-tren-luoi/meta';
import { meta as e3 } from './e3-kadane/meta';
import { meta as e4 } from './e4-day-con-tang/meta';
import { meta as e5 } from './e5-lcs/meta';
import { meta as e6 } from './e6-khoang-cach-sua/meta';
import { meta as e8 } from './e8-cai-tui-so-luong/meta';
import { meta as e9 } from './e9-doi-tien-bitset/meta';
import { meta as e10 } from './e10-qhd-doan/meta';
import { meta as e11 } from './e11-doi-xung/meta';
import { meta as e12 } from './e12-qhd-bitmask/meta';
import { meta as e13 } from './e13-lat-gach-bien/meta';
import { meta as e14 } from './e14-qhd-chu-so/meta';
import { meta as e15 } from './e15-qhd-tren-cay/meta';
import { meta as e16 } from './e16-doi-goc/meta';
import { meta as e17 } from './e17-qhd-dag/meta';
import { meta as e18 } from './e18-cau-hinh-thu-k/meta';
import { meta as e19 } from './e19-may-trang-thai/meta';
import { meta as e20 } from './e20-xac-suat-ky-vong/meta';
import { meta as e21 } from './e21-qhd-fenwick/meta';
import { meta as e22 } from './e22-hang-doi-don-dieu/meta';
import { meta as e23 } from './e23-bao-loi/meta';
import { meta as e24 } from './e24-chia-de-tri-qhd/meta';
import { meta as e25 } from './e25-toi-uu-knuth/meta';
import { meta as e26 } from './e26-tong-tap-con/meta';
import { meta as f1 } from './f1-mang-dong-danh-sach-lien-ket/meta';
import { meta as f2 } from './f2-ngan-xep-ngoac-hau-to/meta';
import { meta as f3 } from './f3-ngan-xep-don-dieu/meta';
import { meta as f4 } from './f4-hang-doi-vong/meta';
import { meta as f5 } from './f5-hang-doi-don-dieu/meta';
import { meta as f6 } from './f6-heap-nhi-phan/meta';
import { meta as f7 } from './f7-duyet-cay-nhi-phan/meta';
import { meta as f8 } from './f8-cay-tim-kiem-nhi-phan/meta';
import { meta as f9 } from './f9-cay-avl/meta';
import { meta as f10 } from './f10-set-map-multiset/meta';
import { meta as f11 } from './f11-dsu/meta';
import { meta as f12 } from './f12-bang-thua/meta';
import { meta as f13 } from './f13-cay-fenwick/meta';
import { meta as f14 } from './f14-fenwick-hai-chieu/meta';
import { meta as f16 } from './f16-cay-phan-doan-lazy/meta';
import { meta as f17 } from './f17-cay-phan-doan-ghep-nut/meta';
import { meta as f18 } from './f18-cay-tron/meta';
import { meta as f19 } from './f19-trie/meta';
import { meta as f20 } from './f20-trie-nhi-phan-xor/meta';
import { meta as f21 } from './f21-dsu-quay-lui/meta';
import { meta as f22 } from './f22-cay-phan-doan-ben-vung/meta';
import { meta as f23 } from './f23-treap/meta';
import { meta as f24 } from './f24-cay-phan-doan-dong/meta';
import { meta as g1 } from './g1-bieu-dien-do-thi/meta';
import { meta as g2 } from './g2-dfs/meta';
import { meta as g3 } from './g3-bfs/meta';
import { meta as g4 } from './g4-loang-tren-luoi/meta';
import { meta as g5 } from './g5-thanh-phan-lien-thong/meta';
import { meta as g6 } from './g6-do-thi-hai-phia/meta';
import { meta as g7 } from './g7-chu-trinh/meta';
import { meta as g8 } from './g8-sap-xep-to-po/meta';
import { meta as g9 } from './g9-cau-khop/meta';
import { meta as g10 } from './g10-tplt-manh/meta';
import { meta as g12 } from './g12-bfs-01/meta';
import { meta as g13 } from './g13-bellman-ford/meta';
import { meta as g14 } from './g14-floyd/meta';
import { meta as g15 } from './g15-kruskal/meta';
import { meta as g16 } from './g16-prim/meta';
import { meta as g17 } from './g17-euler/meta';
import { meta as g18 } from './g18-hamilton/meta';
import { meta as g19 } from './g19-to-mau/meta';
import { meta as h1 } from './h1-trai-cay/meta';
import { meta as h2 } from './h2-lca-nhay-nhi-phan/meta';
import { meta as h3 } from './h3-lca-bang-thua/meta';
import { meta as h4 } from './h4-duong-kinh-tam/meta';
import { meta as h5 } from './h5-gop-nho-vao-lon/meta';
import { meta as h6 } from './h6-hld/meta';
import { meta as h7 } from './h7-phan-ra-trong-tam/meta';
import { meta as h8 } from './h8-cay-ao/meta';
import { meta as h9 } from './h9-do-thi-ham/meta';
import { meta as h10 } from './h10-do-thi-nhieu-lop/meta';
import { meta as h11 } from './h11-song-lien-thong/meta';
import { meta as h12 } from './h12-2-sat/meta';
import { meta as h13 } from './h13-kuhn/meta';
import { meta as h14 } from './h14-hopcroft-karp/meta';
import { meta as h15 } from './h15-edmonds-karp/meta';
import { meta as h16 } from './h16-dinic/meta';
import { meta as h17 } from './h17-lat-cat/meta';
import { meta as h18 } from './h18-mcmf/meta';
import { meta as h19 } from './h19-hungary/meta';
import { meta as i1 } from './i1-xau-co-ban/meta';
import { meta as i2 } from './i2-tim-xau-truc-tiep/meta';
import { meta as i3 } from './i3-bam-xau/meta';
import { meta as i4 } from './i4-kmp/meta';
import { meta as i5 } from './i5-ham-z/meta';
import { meta as i6 } from './i6-manacher/meta';
import { meta as i7 } from './i7-xoay-vong-nho-nhat/meta';
import { meta as i8 } from './i8-aho-corasick/meta';
import { meta as i9 } from './i9-mang-hau-to/meta';
import { meta as i10 } from './i10-automat-hau-to/meta';
import { meta as e27 } from './e27-toi-uu-aliens/meta';
import { meta as e28 } from './e28-slope-trick/meta';
import { meta as k1 } from './k1-vecto/meta';
import { meta as k2 } from './k2-huong-re/meta';
import { meta as k3 } from './k3-doan-thang-cat-nhau/meta';
import { meta as k4 } from './k4-khoang-cach-diem-doan/meta';
import { meta as k5 } from './k5-dien-tich-pick/meta';
import { meta as k6 } from './k6-diem-trong-da-giac/meta';
import { meta as k7 } from './k7-bao-loi/meta';
import { meta as k8 } from './k8-sap-xep-theo-goc/meta';
import { meta as k9 } from './k9-cap-diem-gan-nhat/meta';
import { meta as k10 } from './k10-duong-quet-hop-hinh-chu-nhat/meta';
import { meta as k11 } from './k11-thuoc-kep-xoay/meta';
import { meta as k12 } from './k12-giao-nua-mat-phang/meta';
import { meta as l1 } from './l1-doan-do-phuc-tap/meta';
import { meta as l2 } from './l2-subtask/meta';
import { meta as l3 } from './l3-sinh-test-doi-chieu/meta';
import { meta as l4 } from './l4-nhap-xuat-nhanh/meta';
import { meta as l5 } from './l5-p-np/meta';
import { meta as l6 } from './l6-tuong-tac/meta';
import { meta as e7 } from './e7-cai-tui-01/meta';
import { meta as f15 } from './f15-cay-phan-doan/meta';
import { meta as g11 } from './g11-dijkstra/meta';

/** Bài đã soạn xong. Mỗi bài tải riêng khi mở (lazy load). */
export const LESSONS: Record<string, { meta: LessonMeta; load: () => Promise<{ default: LessonDef }> }> = {
  A1: { meta: a1, load: () => import('./a1-do-phuc-tap/index.tsx') },
  A2: { meta: a2, load: () => import('./a2-doi-co-so/index.tsx') },
  A3: { meta: a3, load: () => import('./a3-kiem-tra-nguyen-to/index.tsx') },
  A4: { meta: a4, load: () => import('./a4-sang-eratosthenes/index.tsx') },
  A5: { meta: a5, load: () => import('./a5-sang-doan/index.tsx') },
  A6: { meta: a6, load: () => import('./a6-phan-tich-thua-so/index.tsx') },
  A7: { meta: a7, load: () => import('./a7-ucln-euclid/index.tsx') },
  A8: { meta: a8, load: () => import('./a8-euclid-mo-rong/index.tsx') },
  A9: { meta: a9, load: () => import('./a9-luy-thua-nhanh/index.tsx') },
  A10: { meta: a10, load: () => import('./a10-ham-phi-so-uoc/index.tsx') },
  A11: { meta: a11, load: () => import('./a11-so-nguyen-lon/index.tsx') },
  A12: { meta: a12, load: () => import('./a12-thao-tac-bit/index.tsx') },
  A13: { meta: a13, load: () => import('./a13-to-hop-pascal/index.tsx') },
  A14: { meta: a14, load: () => import('./a14-bao-ham-loai-tru/index.tsx') },
  A15: { meta: a15, load: () => import('./a15-catalan-chia-keo/index.tsx') },
  A16: { meta: a16, load: () => import('./a16-thang-du-trung-hoa/index.tsx') },
  A17: { meta: a17, load: () => import('./a17-luy-thua-ma-tran/index.tsx') },
  A18: { meta: a18, load: () => import('./a18-miller-rabin-pollard-rho/index.tsx') },
  A19: { meta: a19, load: () => import('./a19-tro-choi-nim-grundy/index.tsx') },
  B1: { meta: b1, load: () => import('./b1-sap-xep-co-ban/index.tsx') },
  B2: { meta: b2, load: () => import('./b2-sap-xep-tron/index.tsx') },
  B3: { meta: b3, load: () => import('./b3-sap-xep-nhanh/index.tsx') },
  B4: { meta: b4, load: () => import('./b4-sap-xep-vun-dong/index.tsx') },
  B5: { meta: b5, load: () => import('./b5-dem-phan-phoi-co-so/index.tsx') },
  B6: { meta: b6, load: () => import('./b6-tim-kiem-nhi-phan/index.tsx') },
  B7: { meta: b7, load: () => import('./b7-nhi-phan-theo-dap-an/index.tsx') },
  B8: { meta: b8, load: () => import('./b8-tim-kiem-tam-phan/index.tsx') },
  B9: { meta: b9, load: () => import('./b9-mang-cong-don/index.tsx') },
  B10: { meta: b10, load: () => import('./b10-mang-hieu/index.tsx') },
  B11: { meta: b11, load: () => import('./b11-hai-con-tro/index.tsx') },
  B12: { meta: b12, load: () => import('./b12-nen-toa-do/index.tsx') },
  B13: { meta: b13, load: () => import('./b13-bang-bam/index.tsx') },
  B14: { meta: b14, load: () => import('./b14-gap-nhau-o-giua/index.tsx') },
  B15: { meta: b15, load: () => import('./b15-chia-can/index.tsx') },
  B16: { meta: b16, load: () => import('./b16-thuat-toan-mo/index.tsx') },
  B17: { meta: b17, load: () => import('./b17-nhi-phan-song-song/index.tsx') },
  C1: { meta: c1, load: () => import('./c1-de-quy/index.tsx') },
  C2: { meta: c2, load: () => import('./c2-thap-ha-noi/index.tsx') },
  C3: { meta: c3, load: () => import('./c3-sinh-nhi-phan/index.tsx') },
  C4: { meta: c4, load: () => import('./c4-sinh-hoan-vi/index.tsx') },
  C5: { meta: c5, load: () => import('./c5-to-hop-chinh-hop/index.tsx') },
  C6: { meta: c6, load: () => import('./c6-n-quan-hau/index.tsx') },
  C7: { meta: c7, load: () => import('./c7-ma-di-tuan/index.tsx') },
  C8: { meta: c8, load: () => import('./c8-sudoku/index.tsx') },
  C9: { meta: c9, load: () => import('./c9-nhanh-can/index.tsx') },
  C10: { meta: c10, load: () => import('./c10-chia-de-tri-doan-con/index.tsx') },
  C11: { meta: c11, load: () => import('./c11-karatsuba/index.tsx') },
  C12: { meta: c12, load: () => import('./c12-cdq/index.tsx') },
  C13: { meta: c13, load: () => import('./c13-tim-kiem-cuc-bo/index.tsx') },
  D1: { meta: d1, load: () => import('./d1-chon-hoat-dong/index.tsx') },
  D2: { meta: d2, load: () => import('./d2-xep-phong/index.tsx') },
  D3: { meta: d3, load: () => import('./d3-doi-tien/index.tsx') },
  D4: { meta: d4, load: () => import('./d4-cai-tui-phan-so/index.tsx') },
  D5: { meta: d5, load: () => import('./d5-lap-lich-han-chot/index.tsx') },
  D6: { meta: d6, load: () => import('./d6-ghep-so-lon-nhat/index.tsx') },
  D7: { meta: d7, load: () => import('./d7-johnson-hai-may/index.tsx') },
  D8: { meta: d8, load: () => import('./d8-huffman/index.tsx') },
  D9: { meta: d9, load: () => import('./d9-tham-lam-hoan-tac/index.tsx') },
  E1: { meta: e1, load: () => import('./e1-nho-hoa-lap-bang/index.tsx') },
  E2: { meta: e2, load: () => import('./e2-duong-di-tren-luoi/index.tsx') },
  E3: { meta: e3, load: () => import('./e3-kadane/index.tsx') },
  E4: { meta: e4, load: () => import('./e4-day-con-tang/index.tsx') },
  E5: { meta: e5, load: () => import('./e5-lcs/index.tsx') },
  E6: { meta: e6, load: () => import('./e6-khoang-cach-sua/index.tsx') },
  E8: { meta: e8, load: () => import('./e8-cai-tui-so-luong/index.tsx') },
  E9: { meta: e9, load: () => import('./e9-doi-tien-bitset/index.tsx') },
  E10: { meta: e10, load: () => import('./e10-qhd-doan/index.tsx') },
  E11: { meta: e11, load: () => import('./e11-doi-xung/index.tsx') },
  E12: { meta: e12, load: () => import('./e12-qhd-bitmask/index.tsx') },
  E13: { meta: e13, load: () => import('./e13-lat-gach-bien/index.tsx') },
  E14: { meta: e14, load: () => import('./e14-qhd-chu-so/index.tsx') },
  E15: { meta: e15, load: () => import('./e15-qhd-tren-cay/index.tsx') },
  E16: { meta: e16, load: () => import('./e16-doi-goc/index.tsx') },
  E17: { meta: e17, load: () => import('./e17-qhd-dag/index.tsx') },
  E18: { meta: e18, load: () => import('./e18-cau-hinh-thu-k/index.tsx') },
  E19: { meta: e19, load: () => import('./e19-may-trang-thai/index.tsx') },
  E20: { meta: e20, load: () => import('./e20-xac-suat-ky-vong/index.tsx') },
  E21: { meta: e21, load: () => import('./e21-qhd-fenwick/index.tsx') },
  E22: { meta: e22, load: () => import('./e22-hang-doi-don-dieu/index.tsx') },
  E23: { meta: e23, load: () => import('./e23-bao-loi/index.tsx') },
  E24: { meta: e24, load: () => import('./e24-chia-de-tri-qhd/index.tsx') },
  E25: { meta: e25, load: () => import('./e25-toi-uu-knuth/index.tsx') },
  E26: { meta: e26, load: () => import('./e26-tong-tap-con/index.tsx') },
  F1: { meta: f1, load: () => import('./f1-mang-dong-danh-sach-lien-ket/index.tsx') },
  F2: { meta: f2, load: () => import('./f2-ngan-xep-ngoac-hau-to/index.tsx') },
  F3: { meta: f3, load: () => import('./f3-ngan-xep-don-dieu/index.tsx') },
  F4: { meta: f4, load: () => import('./f4-hang-doi-vong/index.tsx') },
  F5: { meta: f5, load: () => import('./f5-hang-doi-don-dieu/index.tsx') },
  F6: { meta: f6, load: () => import('./f6-heap-nhi-phan/index.tsx') },
  F7: { meta: f7, load: () => import('./f7-duyet-cay-nhi-phan/index.tsx') },
  F8: { meta: f8, load: () => import('./f8-cay-tim-kiem-nhi-phan/index.tsx') },
  F9: { meta: f9, load: () => import('./f9-cay-avl/index.tsx') },
  F10: { meta: f10, load: () => import('./f10-set-map-multiset/index.tsx') },
  F11: { meta: f11, load: () => import('./f11-dsu/index.tsx') },
  F12: { meta: f12, load: () => import('./f12-bang-thua/index.tsx') },
  F13: { meta: f13, load: () => import('./f13-cay-fenwick/index.tsx') },
  F14: { meta: f14, load: () => import('./f14-fenwick-hai-chieu/index.tsx') },
  F16: { meta: f16, load: () => import('./f16-cay-phan-doan-lazy/index.tsx') },
  F17: { meta: f17, load: () => import('./f17-cay-phan-doan-ghep-nut/index.tsx') },
  F18: { meta: f18, load: () => import('./f18-cay-tron/index.tsx') },
  F19: { meta: f19, load: () => import('./f19-trie/index.tsx') },
  F20: { meta: f20, load: () => import('./f20-trie-nhi-phan-xor/index.tsx') },
  F21: { meta: f21, load: () => import('./f21-dsu-quay-lui/index.tsx') },
  F22: { meta: f22, load: () => import('./f22-cay-phan-doan-ben-vung/index.tsx') },
  F23: { meta: f23, load: () => import('./f23-treap/index.tsx') },
  F24: { meta: f24, load: () => import('./f24-cay-phan-doan-dong/index.tsx') },
  G1: { meta: g1, load: () => import('./g1-bieu-dien-do-thi/index.tsx') },
  G2: { meta: g2, load: () => import('./g2-dfs/index.tsx') },
  G3: { meta: g3, load: () => import('./g3-bfs/index.tsx') },
  G4: { meta: g4, load: () => import('./g4-loang-tren-luoi/index.tsx') },
  G5: { meta: g5, load: () => import('./g5-thanh-phan-lien-thong/index.tsx') },
  G6: { meta: g6, load: () => import('./g6-do-thi-hai-phia/index.tsx') },
  G7: { meta: g7, load: () => import('./g7-chu-trinh/index.tsx') },
  G8: { meta: g8, load: () => import('./g8-sap-xep-to-po/index.tsx') },
  G9: { meta: g9, load: () => import('./g9-cau-khop/index.tsx') },
  G10: { meta: g10, load: () => import('./g10-tplt-manh/index.tsx') },
  G12: { meta: g12, load: () => import('./g12-bfs-01/index.tsx') },
  G13: { meta: g13, load: () => import('./g13-bellman-ford/index.tsx') },
  G14: { meta: g14, load: () => import('./g14-floyd/index.tsx') },
  G15: { meta: g15, load: () => import('./g15-kruskal/index.tsx') },
  G16: { meta: g16, load: () => import('./g16-prim/index.tsx') },
  G17: { meta: g17, load: () => import('./g17-euler/index.tsx') },
  G18: { meta: g18, load: () => import('./g18-hamilton/index.tsx') },
  G19: { meta: g19, load: () => import('./g19-to-mau/index.tsx') },
  H1: { meta: h1, load: () => import('./h1-trai-cay/index.tsx') },
  H2: { meta: h2, load: () => import('./h2-lca-nhay-nhi-phan/index.tsx') },
  H3: { meta: h3, load: () => import('./h3-lca-bang-thua/index.tsx') },
  H4: { meta: h4, load: () => import('./h4-duong-kinh-tam/index.tsx') },
  H5: { meta: h5, load: () => import('./h5-gop-nho-vao-lon/index.tsx') },
  H6: { meta: h6, load: () => import('./h6-hld/index.tsx') },
  H7: { meta: h7, load: () => import('./h7-phan-ra-trong-tam/index.tsx') },
  H8: { meta: h8, load: () => import('./h8-cay-ao/index.tsx') },
  H9: { meta: h9, load: () => import('./h9-do-thi-ham/index.tsx') },
  H10: { meta: h10, load: () => import('./h10-do-thi-nhieu-lop/index.tsx') },
  H11: { meta: h11, load: () => import('./h11-song-lien-thong/index.tsx') },
  H12: { meta: h12, load: () => import('./h12-2-sat/index.tsx') },
  H13: { meta: h13, load: () => import('./h13-kuhn/index.tsx') },
  H14: { meta: h14, load: () => import('./h14-hopcroft-karp/index.tsx') },
  H15: { meta: h15, load: () => import('./h15-edmonds-karp/index.tsx') },
  H16: { meta: h16, load: () => import('./h16-dinic/index.tsx') },
  H17: { meta: h17, load: () => import('./h17-lat-cat/index.tsx') },
  H18: { meta: h18, load: () => import('./h18-mcmf/index.tsx') },
  H19: { meta: h19, load: () => import('./h19-hungary/index.tsx') },
  I1: { meta: i1, load: () => import('./i1-xau-co-ban/index.tsx') },
  I2: { meta: i2, load: () => import('./i2-tim-xau-truc-tiep/index.tsx') },
  I3: { meta: i3, load: () => import('./i3-bam-xau/index.tsx') },
  I4: { meta: i4, load: () => import('./i4-kmp/index.tsx') },
  I5: { meta: i5, load: () => import('./i5-ham-z/index.tsx') },
  I6: { meta: i6, load: () => import('./i6-manacher/index.tsx') },
  I7: { meta: i7, load: () => import('./i7-xoay-vong-nho-nhat/index.tsx') },
  I8: { meta: i8, load: () => import('./i8-aho-corasick/index.tsx') },
  I9: { meta: i9, load: () => import('./i9-mang-hau-to/index.tsx') },
  I10: { meta: i10, load: () => import('./i10-automat-hau-to/index.tsx') },
  E27: { meta: e27, load: () => import('./e27-toi-uu-aliens/index.tsx') },
  E28: { meta: e28, load: () => import('./e28-slope-trick/index.tsx') },
  K1: { meta: k1, load: () => import('./k1-vecto/index.tsx') },
  K2: { meta: k2, load: () => import('./k2-huong-re/index.tsx') },
  K3: { meta: k3, load: () => import('./k3-doan-thang-cat-nhau/index.tsx') },
  K4: { meta: k4, load: () => import('./k4-khoang-cach-diem-doan/index.tsx') },
  K5: { meta: k5, load: () => import('./k5-dien-tich-pick/index.tsx') },
  K6: { meta: k6, load: () => import('./k6-diem-trong-da-giac/index.tsx') },
  K7: { meta: k7, load: () => import('./k7-bao-loi/index.tsx') },
  K8: { meta: k8, load: () => import('./k8-sap-xep-theo-goc/index.tsx') },
  K9: { meta: k9, load: () => import('./k9-cap-diem-gan-nhat/index.tsx') },
  K10: { meta: k10, load: () => import('./k10-duong-quet-hop-hinh-chu-nhat/index.tsx') },
  K11: { meta: k11, load: () => import('./k11-thuoc-kep-xoay/index.tsx') },
  K12: { meta: k12, load: () => import('./k12-giao-nua-mat-phang/index.tsx') },
  L1: { meta: l1, load: () => import('./l1-doan-do-phuc-tap/index.tsx') },
  L2: { meta: l2, load: () => import('./l2-subtask/index.tsx') },
  L3: { meta: l3, load: () => import('./l3-sinh-test-doi-chieu/index.tsx') },
  L4: { meta: l4, load: () => import('./l4-nhap-xuat-nhanh/index.tsx') },
  L5: { meta: l5, load: () => import('./l5-p-np/index.tsx') },
  L6: { meta: l6, load: () => import('./l6-tuong-tac/index.tsx') },
  E7: { meta: e7, load: () => import('./e7-cai-tui-01/index.tsx') },
  F15: { meta: f15, load: () => import('./f15-cay-phan-doan/index.tsx') },
  G11: { meta: g11, load: () => import('./g11-dijkstra/index.tsx') },
};

export const isReady = (code: string) => code in LESSONS;
