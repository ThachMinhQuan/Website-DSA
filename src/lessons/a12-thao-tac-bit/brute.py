# Đối chiếu cho BIT: không dùng toán tử bit nào, chỉ chia và lấy dư cho 2.
import sys

W = 64


def to_bits(x):
    bits = []
    for _ in range(W):
        bits.append(x % 2)
        x //= 2
    return bits


def from_bits(bits):
    v = 0
    for i in range(W - 1, -1, -1):
        v = v * 2 + bits[i]
    return v


data = sys.stdin.read().split()
q = int(data[0])
pos = 1
out = []
for _ in range(q):
    op, a = data[pos], int(data[pos + 1])
    pos += 2
    A = to_bits(a)
    if op == "cnt":
        out.append(str(sum(A)))
        continue
    if op == "low":
        v = 0
        for i in range(W):
            if A[i]:
                v = 2 ** i
                break
        out.append(str(v))
        continue
    b = int(data[pos])
    pos += 1
    if op in ("and", "or", "xor"):
        B = to_bits(b)
        if op == "and":
            R = [x * y for x, y in zip(A, B)]
        elif op == "or":
            R = [1 if x + y > 0 else 0 for x, y in zip(A, B)]
        else:
            R = [(x + y) % 2 for x, y in zip(A, B)]
        out.append(str(from_bits(R)))
    elif op == "shl":
        out.append(str(a * 2 ** b))
    elif op == "shr":
        out.append(str(a // 2 ** b))
    elif op == "get":
        out.append(str(A[b]))
    else:
        if op == "set":
            A[b] = 1
        elif op == "clr":
            A[b] = 0
        else:
            A[b] = 1 - A[b]
        out.append(str(from_bits(A)))
print("\n".join(out))
