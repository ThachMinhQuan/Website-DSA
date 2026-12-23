# Sinh dữ liệu SOTAY. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: vài từ trên bảng chữ nhỏ (dễ có từ đối xứng), dấu cách thừa ở đầu, cuối, giữa.
# Bộ max: dòng dài 10^5 ký tự, có cả từ rất dài đối xứng.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    parts = []
    total = 0
    half = "".join(rng.choice("abc") for _ in range(20000))
    parts.append(half + half[::-1])
    total = len(parts[0])
    while total < 99000:
        w = "".join(rng.choice("abcdefghij") for _ in range(rng.randint(1, 8)))
        if rng.random() < 0.3:
            w = w + w[::-1]
        parts.append(w)
        total += len(w) + 1
    s = " ".join(parts)[:100000].rstrip()
else:
    alpha = rng.choice(["ab", "abc", "xyz"])
    parts = [" " * rng.randint(0, 2)]
    for _ in range(rng.randint(1, 5)):
        parts.append("".join(rng.choice(alpha) for _ in range(rng.randint(1, 5))))
        parts.append(" " * rng.randint(1, 3))
    s = "".join(parts)
    if rng.random() < 0.5:
        s = s.rstrip()
print(s)
