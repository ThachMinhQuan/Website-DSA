# C4. Sinh hoán vị kế tiếp: in k hoán vị đứng ngay sau p theo thứ tự từ điển
import os
import sys


def next_perm(a):
    # biến a thành hoán vị kế tiếp; trả về False nếu a đã là hoán vị cuối (giảm dần)
    n = len(a)
    i = n - 2
    while i >= 0 and a[i] > a[i + 1]:  # @tim-i
        i -= 1
    if i < 0:
        return False  # @het
    j = n - 1
    while a[j] < a[i]:  # @tim-j
        j -= 1
    a[i], a[j] = a[j], a[i]  # @doi
    a[i + 1:] = a[i + 1:][::-1]  # @dao
    return True


def main():
    # @file-io-begin
    if os.path.exists("HOANVI.INP"):
        sys.stdin = open("HOANVI.INP", "r")
        sys.stdout = open("HOANVI.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    out = []
    for _ in range(k):
        if not next_perm(a):
            break
        out.append(" ".join(map(str, a)))  # @in
    sys.stdout.write("".join(s + "\n" for s in out))


main()
