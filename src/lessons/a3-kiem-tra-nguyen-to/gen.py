# Sinh dữ liệu NGUYENTO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def is_prime(n):
    # Miller-Rabin tất định cho n < 3.3e24, chỉ dùng để sinh dữ liệu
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


def prime_near(x):
    while not is_prime(x):
        x -= 1
    return x


if mode == "max":
    nums = [prime_near(10**12 - rng.randint(0, 10**6)) for _ in range(10)]
else:
    q = rng.randint(1, 10)
    nums = []
    for _ in range(q):
        kind = rng.randint(0, 5)
        if kind == 0:
            nums.append(rng.randint(2, 100))
        elif kind == 1:
            nums.append(rng.randint(2, 10**6))
        elif kind == 2:
            p = prime_near(rng.randint(3, 10**4))
            nums.append(p * p)  # số chính phương của số nguyên tố: biên d * d = n
        elif kind == 3:
            nums.append(prime_near(rng.randint(3, 10**8)))
        elif kind == 4:
            nums.append(prime_near(rng.randint(3, 3000)) * prime_near(rng.randint(3, 3000)))
        else:
            # số lớn có ước nhỏ: kiểm tra phép nhân d * d không tràn và dừng sớm
            nums.append(rng.choice([2, 3, 5, 7, 11]) * rng.randint(1, 9 * 10**10))
sys.stdout.write(f"{len(nums)}\n" + "\n".join(map(str, nums)) + "\n")
