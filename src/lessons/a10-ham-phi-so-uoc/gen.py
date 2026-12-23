# Sinh dữ liệu SOUOC. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
SMALL_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 997, 9973]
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


if mode == "max":
    # 10 số nguyên tố lớn nhất không vượt 10^12: thử chia chạy hết đến căn n
    nums = []
    v = 10**12
    while len(nums) < 10:
        if is_prime(v):
            nums.append(v)
        v -= 1
else:
    q = rng.randint(1, 5)
    nums = []
    for _ in range(q):
        kind = rng.randint(0, 3)
        if kind == 0:
            nums.append(rng.randint(1, 20000))
        elif kind == 1:
            x = 1
            while True:
                p = rng.choice(SMALL_PRIMES)
                if x * p > 10**12:
                    break
                x *= p
                if rng.random() < 0.15:
                    break
            nums.append(x)
        elif kind == 2:
            p = rng.choice([9973, 99991, 999983])
            nums.append(p * p if p * p <= 10**12 else p)
        else:
            nums.append(rng.choice([1, 2, 4, 12, 36, 720720]))
sys.stdout.write(f"{len(nums)}\n" + "\n".join(map(str, nums)) + "\n")
