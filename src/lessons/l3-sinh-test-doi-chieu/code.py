# L3. Tìm lỗi: một bạn nộp lời giải "nhanh" cho bài tổng đoạn con lớn nhất (đoạn khác rỗng) nhưng khởi tạo best = 0.
# Ta viết "trâu" O(n²) chắc chắn đúng, rồi sinh R bộ test bằng bộ sinh số giả ngẫu nhiên cố định
# x = (1103515245·x + 12345) mod 2^31, so hai kết quả và in bộ test đầu tiên làm hai bên khác nhau. O(R·n²).
import os
import sys

state = 0  # trạng thái bộ sinh


def next_rand(lo, hi):  # số nguyên trong [lo, hi]
    global state
    state = (1103515245 * state + 12345) % 2147483648
    return lo + state % (hi - lo + 1)


def trau(a):  # xét mọi đoạn [i, j]
    best = None
    for i in range(len(a)):
        s = 0
        for j in range(i, len(a)):
            s += a[j]
            if best is None or s > best:
                best = s
    return best


def nhanh(a):  # lời giải của bạn: có lỗi
    best = cur = 0
    for v in a:
        cur = max(cur + v, 0)
        best = max(best, cur)
    return best


def main():
    global state
    # @file-io-begin
    if os.path.exists("TIMLOI.INP"):
        sys.stdin = open("TIMLOI.INP", "r")
        sys.stdout = open("TIMLOI.OUT", "w")
    # @file-io-end
    state, R, nmax, lo, hi = map(int, sys.stdin.read().split())
    for t in range(1, R + 1):
        n = next_rand(1, nmax)  # @sinh
        a = [next_rand(lo, hi) for _ in range(n)]
        A = trau(a)  # @trau
        B = nhanh(a)  # @nhanh
        if A != B:  # @so-sanh
            print(t)
            print(n)
            print(" ".join(map(str, a)))
            print(A, B)  # @in
            return
    print("KHONG")


main()
