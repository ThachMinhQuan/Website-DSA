# Đối chiếu KIPGIO: tính thẳng số phép tính bằng số nguyên lớn (n! chỉ tính khi n ≤ 30, lớn hơn thì chắc chắn vượt 10^9).
import math
import sys

data = list(map(int, sys.stdin.read().split()))
q = data[0]
LIMIT = 10**30
for i in range(q):
    n, T = data[1 + 2 * i], data[2 + 2 * i]
    B = T * 10**8
    ops = [
        math.factorial(n) if n <= 30 else LIMIT,
        2**n if n <= 200 else LIMIT,
        n**4,
        n**3,
        n**2,
        n * math.isqrt(n),
        n * len(bin(n)[2:]),
        n,
        math.isqrt(n),
        len(bin(n)[2:]),
    ]
    names = ["n!", "2^n", "n^4", "n^3", "n^2", "n*sqrt(n)", "n*log(n)", "n", "sqrt(n)", "log(n)"]
    print(next(names[k] for k in range(10) if ops[k] <= B))
