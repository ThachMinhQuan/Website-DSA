# Đối chiếu LAPLAI: tính z[i] bằng cách so trực tiếp từ đầu cho mỗi i, O(n^2).
import sys

s = sys.stdin.readline().strip()
n = len(s)
z = [n]
for i in range(1, n):
    k = 0
    while i + k < n and s[k] == s[i + k]:
        k += 1
    z.append(k)
print(" ".join(map(str, z)))
print(sum(z[1:]))
