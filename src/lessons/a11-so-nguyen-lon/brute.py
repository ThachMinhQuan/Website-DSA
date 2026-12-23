# Đối chiếu cho SOLON: dùng số nguyên có sẵn của Python.
import sys

if hasattr(sys, "set_int_max_str_digits"):
    sys.set_int_max_str_digits(0)

data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    a, op, b = int(data[1 + 3 * k]), data[2 + 3 * k], int(data[3 + 3 * k])
    if op == "+":
        out.append(str(a + b))
    elif op == "-":
        out.append(str(a - b))
    elif op == "*":
        out.append(str(a * b))
    else:
        out.append(f"{a // b} {a % b}")
print("\n".join(out))
