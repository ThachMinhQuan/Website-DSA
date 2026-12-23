# Sinh dữ liệu GOIY. Cách gọi: gen.py <seed> <small|max>
# Chữ cái ít để các từ chung tiền tố nhiều. Thao tác cuối luôn là câu hỏi.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q, alpha, maxlen = 100000, "abcde", 8
else:
    q, alpha, maxlen = rng.randint(1, 10), rng.choice(["ab", "abc"]), 4
words = []
ops = []
for k in range(q):
    t = rng.choices([1, 2, 3], weights=[5, 3, 2])[0] if k < q - 1 else rng.randint(2, 3)
    if t == 1 or not words or rng.random() < 0.3:
        s = "".join(rng.choice(alpha) for _ in range(rng.randint(1, maxlen)))
    else:
        w = rng.choice(words)
        s = w[:rng.randint(1, len(w))] if t == 2 else w
    if t == 1:
        words.append(s)
    ops.append(f"{t} {s}")
if mode == "max":
    # vài từ rất dài để trie sâu
    for j in range(5):
        ops[j] = "1 " + "a" * 40000 + "b" * j
print(q)
print("\n".join(ops))
