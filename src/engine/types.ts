// Kiểu dữ liệu chung của mọi mô phỏng.
// Thuật toán (generator) phát ra danh sách Step; trình phát và khung vẽ chỉ đọc danh sách này.

export type Role = 'chua-xet' | 'dang-xet' | 'so-sanh' | 'da-chot' | 'loai' | 'ket-qua';

/** Đánh dấu một phần tử theo vai trò. target do từng bài tự đặt, ví dụ "a:3", "node:5", "edge:2". */
export interface Mark {
  target: string;
  role: Role;
}

/** Một khung trong ngăn xếp lời gọi. */
export interface Frame {
  name: string;
  detail: string;
}

export interface Counters {
  compare?: number;
  assign?: number;
  visit?: number;
  swap?: number;
}

/** Câu hỏi của chế độ đoán trước: hỏi trước khi hiện bước mang câu hỏi này. */
export interface Ask {
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Step<S> {
  anchor: string; // tên neo, chung cho C++ và Python
  state: S; // ảnh chụp trạng thái dữ liệu tại bước này
  marks: Mark[]; // phần tử nào ở vai trò nào
  vars: Record<string, string | number>; // biến đang theo dõi
  callStack?: Frame[]; // cho thuật toán đệ quy
  counters: Counters;
  message: string; // một câu tiếng Việt: làm gì và vì sao
  ask?: Ask;
}

export type ParseResult<I> = { ok: true; value: I; warning?: string } | { ok: false; error: string };

export type PresetKind = 'thuong' | 'bien' | 'xau-nhat';

export interface Preset {
  label: string;
  kind: PresetKind;
  text: string;
  options?: Record<string, string>;
}

export interface SimOption {
  id: string;
  label: string;
  choices: { value: string; label: string }[];
}

/** Phần thuần thuật toán của một mô phỏng: không phụ thuộc React, chạy được trong Node để kiểm chứng. */
export interface SimCore<I, S> {
  inputHelp: string;
  parse(text: string): ParseResult<I>;
  presets: Preset[];
  random(): string;
  options?: SimOption[];
  trace(input: I, opts: Record<string, string>): Generator<Step<S>, unknown, void>;
}
