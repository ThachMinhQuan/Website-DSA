# Đối chiếu cho MATRAN: tính lần lượt a[k], a[k+1], ..., a[n] theo đúng công thức truy hồi.
import sys

MOD = 1_000_000_007
data = sys.stdin.read().split()
k = int(data[0])
c = list(map(int, data[1:1 + k]))
a = list(map(int, data[1 + k:1 + 2 * k]))
q = int(data[1 + 2 * k])
ns = list(map(int, data[2 + 2 * k:2 + 2 * k + q]))
seq = a[:]
while len(seq) <= max(ns):
    m = len(seq)
    seq.append(sum(c[j] * seq[m - 1 - j] for j in range(k)) % MOD)
print("\n".join(str(seq[n]) for n in ns))
