# Chấm DULICH: chi phí đúng; hành trình bắt đầu và kết thúc ở 1, qua mỗi thành phố đúng một lần, tổng đúng bằng chi phí.
# Cách gọi: check.py <inp> <exp> <out>; mã thoát 0 là đúng.
import sys


def main():
    data = open(sys.argv[1]).read().split()
    n = int(data[0])
    c = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]
    want = int(open(sys.argv[2]).read().split()[0])
    lines = open(sys.argv[3]).read().split("\n")
    try:
        got = int(lines[0].strip())
        tour = [int(x) for x in lines[1].split()]
    except (ValueError, IndexError):
        print("Sai định dạng")
        return 1
    if got != want:
        print(f"Chi phí {got}, đáp án {want}")
        return 1
    if len(tour) != n + 1 or tour[0] != 1 or tour[-1] != 1 or sorted(tour[:-1]) != list(range(1, n + 1)):
        print(f"Hành trình không hợp lệ: {tour}")
        return 1
    cost = sum(c[tour[k] - 1][tour[k + 1] - 1] for k in range(n))
    if cost != want:
        print(f"Hành trình dài {cost}, không bằng {want}")
        return 1
    return 0


sys.exit(main())
