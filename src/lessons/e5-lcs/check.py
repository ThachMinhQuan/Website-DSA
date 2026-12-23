# Chấm LCS: độ dài đúng, xâu in ra có đúng độ dài đó và là dãy con của cả hai xâu.
# Cách gọi: check.py <inp> <exp> <out>; mã thoát 0 là đúng.
import sys


def is_sub(x, y):
    it = iter(y)
    return all(c in it for c in x)


def main():
    s, t = open(sys.argv[1]).read().split()[:2]
    want = int(open(sys.argv[2]).read().split()[0])
    lines = open(sys.argv[3]).read().split("\n")
    try:
        got = int(lines[0].strip())
    except (ValueError, IndexError):
        print("Dòng 1 không phải số nguyên")
        return 1
    if got != want:
        print(f"Độ dài {got}, đáp án {want}")
        return 1
    z = lines[1].strip() if len(lines) > 1 else ""
    if len(z) != want:
        print(f"Xâu '{z}' dài {len(z)}, cần {want}")
        return 1
    if not (is_sub(z, s) and is_sub(z, t)):
        print(f"'{z}' không là dãy con chung")
        return 1
    return 0


sys.exit(main())
