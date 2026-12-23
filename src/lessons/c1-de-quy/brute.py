# Đối chiếu cho DEQUY: tính bằng vòng lặp; số lời gọi đếm bằng công thức truy hồi calls(n) = 1 + calls(n-1) + calls(n-2).
import sys

n = int(sys.stdin.read().split()[0])
f = 1
for i in range(1, n + 1):
    f = f * i % 1000000007
a, b = 0, 1
for _ in range(n):
    a, b = b, a + b
calls = [1, 1]
for i in range(2, n + 1):
    calls.append(1 + calls[i - 1] + calls[i - 2])
print(f)
print(a)
print(calls[n])
