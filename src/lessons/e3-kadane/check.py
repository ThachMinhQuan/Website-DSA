# Chấm KADANE: tổng phải bằng đáp án, đoạn l r phải hợp lệ và có đúng tổng đó.
# Cách gọi: check.py <inp> <exp> <out>; mã thoát 0 là đúng.
import sys


def main():
    inp = open(sys.argv[1]).read().split()
    exp = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    n = int(inp[0])
    a = [int(x) for x in inp[1 : 1 + n]]
    want = int(exp[0])
    if len(out) != 3:
        print("Cần đúng 3 số: tổng, l, r")
        return 1
    try:
        got, l, r = int(out[0]), int(out[1]), int(out[2])
    except ValueError:
        print("Kết quả không phải số nguyên")
        return 1
    if got != want:
        print(f"Tổng {got}, đáp án {want}")
        return 1
    if not (1 <= l <= r <= n):
        print(f"Đoạn [{l}, {r}] không hợp lệ")
        return 1
    if sum(a[l - 1 : r]) != want:
        print(f"Đoạn [{l}, {r}] có tổng {sum(a[l - 1 : r])}, không phải {want}")
        return 1
    return 0


sys.exit(main())
