# Đối chiếu cho NHIPHAN: duyệt mọi số từ 0 tới 2^n − 1, đổi ra xâu nhị phân, lọc "11".
import sys

n = int(sys.stdin.read().split()[0])
res = []
for x in range(1 << n):
    s = format(x, "b").zfill(n) if n > 0 else ""
    if "11" not in s:
        res.append(s)
sys.stdout.write(str(len(res)) + "\n" + "".join(s + "\n" for s in res))
