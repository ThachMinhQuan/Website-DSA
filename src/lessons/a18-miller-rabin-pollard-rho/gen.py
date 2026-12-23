# Sinh dữ liệu PHANTICHLON. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def is_prime(n):
    if n < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def prime_near(lo, hi):
    while True:
        v = rng.randint(lo, hi)
        if is_prime(v):
            return v


nums = []
if mode == "max":
    for _ in range(8):  # tích hai số nguyên tố gần 10^9: trường hợp khó nhất cho rho
        nums.append(prime_near(6 * 10**8, 10**9) * prime_near(6 * 10**8, 10**9))
    nums.append(prime_near(9 * 10**17, 10**18))
    nums.append(2**59)
else:
    for _ in range(rng.randint(1, 5)):
        kind = rng.randint(0, 5)
        if kind == 0:
            nums.append(rng.randint(1, 10**6))
        elif kind == 1:
            nums.append(prime_near(2, 10**4) * prime_near(2, 10**4))
        elif kind == 2:  # nhiều thừa số nhỏ, có lũy thừa
            x = 1
            while x < 10**10:
                x *= rng.choice([2, 3, 5, 7, 11, 13, 101])
            nums.append(x)
        elif kind == 3:
            nums.append(prime_near(10**9, 10**10) * rng.choice([1, 2, 3, 9, 1024]))
        elif kind == 4:
            p = prime_near(2, 1000)
            nums.append(p ** rng.randint(2, 4))
        else:  # số Carmichael: đánh lừa kiểm tra Fermat
            nums.append(rng.choice([561, 1105, 1729, 2465, 2821, 6601, 8911, 41041, 825265]))
sys.stdout.write(f"{len(nums)}\n" + "\n".join(map(str, nums)) + "\n")
