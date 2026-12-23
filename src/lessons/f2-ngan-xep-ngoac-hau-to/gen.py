# Sinh dữ liệu NGOAC. Cách gọi: gen.py <seed> <small|max>
# Phần lớn là dãy đúng rồi làm hỏng ngẫu nhiên vài chỗ, để cả ba kiểu kết quả đều xuất hiện.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
n = 10**6 if mode == "max" else rng.randint(1, 16)
pairs = ["()", "[]", "{}"]
# sinh dãy đúng độ dài chẵn gần n bằng ngăn xếp
out = []
st = []
for i in range(n - n % 2):
    left = n - n % 2 - i
    if st and (len(st) == left or rng.random() < 0.5):
        out.append(pairs[st.pop()][1])
    else:
        k = rng.randrange(3)
        st.append(k)
        out.append(pairs[k][0])
if n % 2:
    out.insert(rng.randint(0, len(out)), rng.choice("([{)]}"))
kind = rng.random()
if mode == "max":
    # hỏng ở rất gần cuối để phải đi gần hết xâu
    p = n - 3
    out[p] = ")" if out[p] != ")" else "]"
elif kind < 0.5 and out:
    for _ in range(rng.randint(1, 2)):
        p = rng.randrange(len(out))
        out[p] = rng.choice("([{)]}")
print("".join(out))
