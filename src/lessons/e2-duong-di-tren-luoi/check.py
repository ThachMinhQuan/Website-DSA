# Chấm LUOI: tổng phải bằng đáp án, đường đi phải hợp lệ và đúng tổng đó.
# Cách gọi: check.py <inp> <exp> <out>; mã thoát 0 là đúng.
import sys


def main():
    inp = open(sys.argv[1]).read().split()
    exp = open(sys.argv[2]).read().split("\n")
    out = open(sys.argv[3]).read().split("\n")
    m, n = int(inp[0]), int(inp[1])
    a = [[int(inp[2 + i * n + j]) for j in range(n)] for i in range(m)]
    want = int(exp[0].strip())
    try:
        got = int(out[0].strip())
    except (ValueError, IndexError):
        print("Dòng 1 không phải số nguyên")
        return 1
    if got != want:
        print(f"Tổng {got}, đáp án {want}")
        return 1
    path = out[1].strip() if len(out) > 1 else ""
    if len(path) != m + n - 2 or path.count("D") != m - 1 or any(c not in "DR" for c in path):
        print(f"Đường đi không hợp lệ: '{path}'")
        return 1
    i = j = 0
    s = a[0][0]
    for c in path:
        if c == "D":
            i += 1
        else:
            j += 1
        s += a[i][j]
    if s != want:
        print(f"Đường đi có tổng {s}, không phải {want}")
        return 1
    return 0


sys.exit(main())
