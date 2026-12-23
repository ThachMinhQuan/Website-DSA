# Đối chiếu DINHNUI: đỉnh là vị trí lớn nhất (tìm tuyến tính). Bản ghi câu hỏi dựng lại bằng đệ quy trên đoạn [lo, hi]
# chỉ dùng vị trí đỉnh đã biết (mid < đỉnh ⇔ a_mid < a_mid+1), rồi kiểm tra số câu hỏi không vượt 2·⌈log2 n⌉.
import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]
peak = max(range(n), key=lambda i: a[i]) + 1
lines = []


def go(lo, hi):
    if lo >= hi:
        return lo
    mid = (lo + hi) // 2
    lines.append(f"? {mid}")
    lines.append(f"? {mid + 1}")
    return go(mid + 1, hi) if mid < peak else go(lo, mid)


assert go(1, n) == peak
assert len(lines) <= 2 * (n - 1).bit_length()
lines.append(f"! {peak}")
print("\n".join(lines))
